// 명단에 '홍'으로 시작하는 학생이 한 명이라도 있는지 확인하는 코드를 작성하세요.

// studentList 가져오기
import studentList from "./data/studentList.js";

// 홍으로 시작하는 사람에 대한 boolean
// 기본값 false
let hongStart = false;

// studentList에서
// foreach를 통해 순회하면서 확인
studentList.forEach((element) => {
  // 만약에 element의 첫번째에
  // 홍이라는 글자가 들어가면
  // hongStart true
  if (element[0] === "홍") {
    hongStart = true;
  }
});

// hongstart가 true면 그대로 존재한다고 함
// false면 존재하지 않는다 함
hongStart
  ? console.log("홍으로 시작하는 이름이 존재")
  : console.log("홍으로 시작하는 이름이 존재하지 않음");
