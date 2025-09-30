import { useContext, useEffect, useState } from "react";
import "./Topic.scss";
import { getQuestions, getTopic } from "../services/userService";
import { LoginContext } from "../component/User/LoginProvider";

function Topic() {
  const [topics, setTopics] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);

  //   Lưu đáp án user chọn
  const [userAnswers, setUserAnswers] = useState({});

  // Lưu kết quả sau khi nộp bài
  const [results, setResults] = useState([]);

  // Lưu chủ đề đã làm
  const { setTopiced } = useContext(LoginContext);

  // Danh sách kết quả của các lần làm
  const { setListResult } = useContext(LoginContext);

  // Gọi API danh sách chủ đề
  useEffect(() => {
    async function fetchData() {
      const t = await getTopic();
      setTopics(t);
    }
    fetchData();
  }, []);

  // Gọi API dannh sách câu hỏi
  useEffect(() => {
    async function fetchData() {
      const q = await getQuestions();
      setQuestions(q);
    }
    fetchData();
  }, []);

  // Lọc ra câu hỏi với chủ đề đã chọn
  const handleQuiz = (topicId) => {
    // Lọc ra chủ đề tương ứng khi click vào làm bài - topicId
    const topic = topics.find((t) => t.id === topicId); // {id: 1, name: 'HTML'}

    // Lọc ra mảng câu hỏi theo chủ đề - topicId
    const topicAnswers = questions.filter((ques) => ques.topicId === topicId);
    setSelectedTopic({
      ...topic, // Dùng toán tử spreed trải id: 1, name: 'HTML' ra luôn
      topicAnswers,
    });
    setTopiced(topic.name);
    setResults(null);
  };

  // Hàm xử lý khi chọn đáp án
  const handleAnswerSelect = (questionId, answerIndex) => {
    setUserAnswers({
      ...userAnswers,
      [questionId]: answerIndex,
    });
  };
  // console.log(selectedTopic);

  // Xử lý khi nộp bài
  const handleOnClick = () => {
    let score = 0;
    selectedTopic.topicAnswers.forEach((ans) => {
      if (userAnswers[ans.id] === ans.correctAnswer) {
        //userAnswers[ans.id]: lấy index của đáp án đã chọn
        score++;
      }
    });
    const total = selectedTopic.topicAnswers.length;
    const totalCorect = score;
    const totalIncorect = total - score;
    const percentCerect = (totalCorect / total) * 100;
    setResults({ total, totalCorect, totalIncorect, percentCerect });

    const newResults = {
      id: Date.now(),
      idTopic: selectedTopic.id,
      name: selectedTopic.name,
      topicAnswers: selectedTopic.topicAnswers,
      userAnswers: userAnswers,
      total,
      totalCorect,
      totalIncorect,
      percentCerect,
    };
    setListResult((prev) => [...prev, newResults]);
    // setUserAnswers({});
  };

  return (
    <>
      <div style={{ paddingBottom: 50 }}>
        {/* Nếu chưa chọn chủ đề nào thì ... */}
        {!selectedTopic && (
          <>
            <h3>Danh sách chủ đề ôn luyện</h3>

            <table>
              <tbody>
                <tr>
                  <th>id</th>
                  <th>Tên chủ đề</th>
                  <th>Làm bài</th>
                </tr>
                {topics.map((topic) => (
                  <tr key={topic.id}>
                    <td>{topic.id}</td>
                    <td>{topic.name}</td>
                    <td>
                      <button onClick={() => handleQuiz(topic.id)}>
                        Làm bài
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* Hiển thị câu hỏi khi chọn chủ đề */}
        {selectedTopic && (
          <div>
            <h3>Bạn đang làm chủ đề: {selectedTopic.name}</h3>
            {selectedTopic.topicAnswers.map((ans, index) => (
              <div key={index}>
                <h4>
                  Câu {index + 1}. {""} {ans.question}{" "}
                </h4>
                {results && (
                  <div>
                    {userAnswers[ans.id] === ans.correctAnswer ? (
                      <span style={{ color: "green" }}>Đúng</span>
                    ) : (
                      <span style={{ color: "red" }}>
                        Sai! Đáp án đúng là {ans.answers[ans.correctAnswer]}
                      </span>
                    )}
                  </div>
                )}
                <div>
                  {ans.answers.map((a, idx) => (
                    <div key={idx}>
                      <label
                        style={{
                          color: !results
                            ? "black"
                            : idx === ans.correctAnswer
                            ? "green"
                            : userAnswers[ans.id] === idx
                            ? "red"
                            : "black",
                        }}
                      >
                        <input
                          type="radio"
                          name={ans.id}
                          value={idx}
                          checked={userAnswers[ans.id] === idx} // đáp án tick vào phải bằng index
                          onChange={() => handleAnswerSelect(ans.id, idx)}
                        />
                        { a}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {!results ? (
              <div>
                <button onClick={handleOnClick}>Nộp bài</button>
                <button
                  onClick={() => {
                    setSelectedTopic(null);
                    setUserAnswers({});
                    setResults([]);
                  }}
                >
                  Quay lại
                </button>
              </div>
            ) : (
              <div>
                <div>
                  Bạn đúng: {results.totalCorect} / {results.total}
                </div>
                <div>Sai: {results.totalIncorect}</div>
                <div>Tỷ lệ đúng: {results.percentCerect}%</div>
                <button
                  onClick={() => {
                    setUserAnswers({});
                    setResults(null);
                  }}
                >
                  Làm lại
                </button>
                <button
                  onClick={() => {
                    setSelectedTopic(null);
                    setUserAnswers({});
                    setResults([]);
                  }}
                >
                  Quay lại
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default Topic;
