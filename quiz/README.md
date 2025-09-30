Giải thích đoạn 
`if(userAnswers[ans.id] === ans.correctAnswer)`

- userAnswers: là 1 obj dùng để lưu đáp án đã chọn
- ans.id: là id của câu hỏi hiện tại
- userAnswers[ans.id]: sẽ in ra index của đáp án mà user đã chọn
- Ví dụ 
```
let userAnswers = { 
  1: 0,  // user chọn đáp án index=0 cho câu hỏi ans.id: id=1
  2: 2   // user chọn đáp án index=2 cho câu hỏi ans.id: id=2
}
```
- Nếu đang render câu hỏi id=1 → userAnswers[1] sẽ in ra 0.

- Nếu đang render câu hỏi id=2 → userAnswers[2] sẽ in ra 2.

Trong thằng 
selectedTopic
{
    id:1,
    name: "HTML",
    topicAnswers: [
        {
            {id: 1, topicId: 1, question: 'HTML là viết tắt của?', answers: Array(3),correctAnswer:0}
            {id: 2, topicId: 1, question: 'Thẻ <a> dùng để?', answers: Array(3), correctAnswer: 0}

        }
    ]
}
