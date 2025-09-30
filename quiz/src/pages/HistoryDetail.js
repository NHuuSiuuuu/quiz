import { useParams } from "react-router-dom";

import { useContext } from "react";
import { LoginContext } from "../component/User/LoginProvider";

function HistoryDetail() {
  const param = useParams(); // Thằng này lấy tham số id từ URL - dạng string
  const { listResult } = useContext(LoginContext);

  // Lọc tìm kết quả có id trùng với id đã chọn
  console.log(listResult);
  const result = listResult.find((r) => r.id === parseInt(param.id));
  console.log(result);

  return (
    <div>
      <h3>{result.name}</h3>
      <h4>
        Đúng: {result.totalCorect}/{result.total} câu
      </h4>
      <h4>{result.percentCerect} %</h4>

      <div>
        {result.topicAnswers.map((ans, index) => (
          <div key={index}>
            <h4>
              {" "}
              Câu {index + 1}. {""} {ans.question}{" "}
            </h4>
            <div>
              {/* đáp án ng dùng chọn === đáp án */}
              {result.userAnswers[ans.id] === ans.correctAnswer ? (
                <span style={{ color: "green" }}>Đúng</span>
              ) : (
                <span style={{ color: "red" }}>
                  Sai! Đáp án đúng là{" "}
                  <b style={{ color: "green" }}>
                    {ans.answers[ans.correctAnswer]}
                  </b>
                </span>
              )}
            </div>
            {ans.answers.map((a, idx) => (
              <div key={idx}>
                <label
                  style={{
                    color:
                      idx === ans.correctAnswer
                        ? "green" // đáp án đúng luôn xanh
                        : result.userAnswers[ans.id] === idx
                        ? "red" // user chọn mà sai thì đỏ
                        : "black", // còn lại đen
                  }}
                >
                  <input
                    type="radio"
                    disabled
                    checked={idx === result.userAnswers[ans.id]}
                  />
                  {a}
                </label>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default HistoryDetail;
