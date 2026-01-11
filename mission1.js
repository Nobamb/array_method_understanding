// 전체 명단을 문자열로 출력하여 모든 학생의 이름이 쉼표로 구분되게 하기

// 학생 명단 가져오기
import studentList from "./data/studentList.js";

// 문자열로 출력하되, 쉼표로 구분되게
// 문자열을 담을 변수 생성
let result = ""

// studentList를 하나씩 분해하여 result에 ,로 구분하여 출력
studentList.forEach((element, idx) => {
    // 만약에 마지막 문장이 아니라면
    if(idx !== studentList.length - 1){
        // result에 하나씩 ,를 붙이면서 추가
        result+=`${element}, `
    }
    // 마지막 문장이라면
    // 쉼표없이 마무리
    else{
        result += `${element}`
    }

});


// result 출력
console.log(result)