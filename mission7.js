// 명단에서 성씨가 '김'씨인 학생의 이름을 찾아 출력하는 코드를 작성하세요


// studentList 가져오기
import studentList from "./data/studentList.js";


// foreach를 통해 출력하기
studentList.forEach((element)=> {

    // 성 지정하기
    const firstName = element[0];

    // 찾을 성 지정
    const findFirstName = "김";

    // 만약 찾을 성과 현재 성이 동일시
    // 출력
    if(firstName === findFirstName){
        console.log(element)
    }


})