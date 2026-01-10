// 명단 중 세 번째 학생이 전학을 갔고, 새 학생이 그 자리에 왔습니다. 기존 학생을 제거하고 새 학생을 추가하는 코드를 작성하세요
// studentList 가져오기
import studentList from "./data/studentList.js"

// 변경할 이름
const newStudent = "공욱재"

// 세번째 학생 변경
let newStudentList = []
// 세번째 학생 변경
studentList.map((element,i)=> {


    console.log(element)

    // 만약에 3번째다
    // 이말인즉슨, i가 2일 때
    // newStudent 투입
    if(i === 2){
        newStudentList[i] = newStudent
    }
    // 아닐 경우에는 element투입
    else{
        newStudentList[i] = element
    }

})

// newStudentList 출력
console.log(newStudentList)