// 임의의 학생(본인이름) 명단에서 몇 번째에 있는지 찾아서 그 위치를 출력하는 코드를 작성하세요.

// 학생 명단 가져오기
import studentList from "./data/studentList.js";

// 찾을 이름 지정
// 중앙에 있는 윤서준 지정
const findName = "윤서준"

// studentList에서 윤서준 이름 찾기
studentList.find((element,idx)=> {
    // 만약에 이름이 같다면?
    if(element === findName){
        // 이름과 인덱스 출력
        console.log(idx, element)

    }

})
