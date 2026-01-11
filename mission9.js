// 모든 학생의 이름 앞에 '학생_'을 붙여 새로운 형식으로 명단을 만드는 코드를 작성하세요
// 학생 가져오기
import studentList from "./data/studentList.js"

// 새로운 명단 지정
let newStudentList = []

// 학생 붙여서 맵을 통해 추가
newStudentList = studentList.map((element)=>{

    return `학생_${element}`

}

)

// 출력
console.log(newStudentList)