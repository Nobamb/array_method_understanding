// 모든 학생들의 이름이 세 글자인지 확인하는 코드를 작성하세요.

// 학생 명단 가져오기

import studentList from "./data/studentList.js";

// 모두 이름이 3글자인지 점검
// 한번만출력할것이면 filter의 경우,
// 배열 내의 값마다 값이 출력되기 때문

// 기본값 true
let checkThree = true;

// foreach를 통해 studentList내의
// 모든 값들을 확인
studentList.filter((element) => {
  // 하나라도 3글자가 아니라면
  if (element.length !== 3) {
    // checkThree false
    checkThree = false;
  }
});

// checkThree를 비교하여
// true면 o
// false면 x를 출력
checkThree ? console.log("o") : console.log("x")


// // filter를 통해
// studentList.filter((element) => {
//   // element의 길이가 3인지 확인
//   if (element.length !== 3) {
//     // 하나라도 3이 아니라면 x
//     return console.log("x");
//   }

//   // 모두 3이면 o 반환
//   return console.log("o");
// });
