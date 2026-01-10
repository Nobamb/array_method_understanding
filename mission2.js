// 명단에서 마지막 학생이 전학을 갔습니다. 이 학생을 명단에서 제거하고, 그 학생의 이름을 출력하는 코드를 작성하세요
// 학생 리스트 가져오기
import studentList from "./data/studentList.js";


/** 마지막 학생 인덱스 지정 */ 
const studentListMaxIndex = studentList.length - 1
// 명단에서 학생 이름 제거하고
const removeStudent = studentList.pop(studentListMaxIndex)
// 제거된 학생 이름 출력
console.log(removeStudent)


// 명단 출력
console.log(`현재 학생인원 ${studentList}`)