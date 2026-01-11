// 명단 중에서 두번째부터 네 번째 학생까지만 따로 명단을 만들려고 합니다. 이 부분 명단을 복사하여 새로운 배열을 만드는 코드를 작성하세요

// studentList 가져오기
import studentList from "./data/studentList.js";


// 새로운 배열 지정
let newStudentList = []

// newStudentList에 
// studentList의 2~4번째 값 담기
studentList.forEach((element, index)=> {

    console.log(index)
    // 인덱스가 1~3일 때
    if(index >= 1 && index <= 3){
        // 배열에 값 추가
        newStudentList.push(element)
    }

})

// newStudentList 출력
console.log(newStudentList)