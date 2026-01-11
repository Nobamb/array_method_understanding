// 명단에 있는 모든 학생들의 이름을 하나의 문자열로 연결하여 출력하는 코드를 작성하세요
// 학생 명단 가져오기
import studentList from "./data/studentList.js";


// 문자열 지정할 변수 설정
let result = ""
// foreach로 변수에 값을 추가한 후 저장해보기
studentList.forEach((element)=>{

    result += element

})

// 출력
console.log(result)