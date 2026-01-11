//  명단에서 이름에 '승'을 포함하는 모든 학생들의 이름을 찾아 새로운 명단을 만드는 코드를 작성하세요.

// studentList 가져오기
import studentList from "./data/studentList.js";

// 명단 지정
let newStudentList = [];

// foreach를 통해 모든 학생들의 이름에서
// '승'이라는 이름이 포함되어있는지 확인
studentList.forEach((name) => {
  // 승이 들어가는지 점검하는 boolean
  // 기본값 fasle
  let checkName = false;


  for (let i = 0; i < name.length - 1; i++) {
    if (name[i] === "승") {
      checkName = true;
    }
  }
  // checkName이 true일 때
  if (checkName) {
    // name을 newStudentList에 추가
    newStudentList.push(name);
  }
});

// newStudent출력
console.log(newStudentList);
