// 명단의 순서를 역순으로 바꾸고자 합니다. 이를 위한 코드를 작성하세요

// studentList 불러오기
import studentList from "./data/studentList.js";

/** studentList 최대 인덱스 값 */
const studentListMaxIndex = studentList.length -1

// 새로운 명단 지정
let newStudentList = []
// 배열 양늘리기
newStudentList.length = studentListMaxIndex + 1

// studentList map을 통해 지정
studentList.map((element, idx) => {

    // newStudentList에 역순으로 인덱스 추가
    // maxIndex - idx의 형식
    newStudentList[studentListMaxIndex - idx] = element

})

// newStudentList 출력
console.log(newStudentList)