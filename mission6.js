// 명단에 같은 이름(성씨제외)을 가진 학생이 두 명 있습니다. 이 중 마지막에 있는 학생의 위치를 찾아 출력하는 코드를 작성하세요

// studentList 가져오기
import studentList from "./data/studentList.js";

// 같은 이름을 가진 명단 중
// 마지막으로 저장될 이름과 인덱스 저장 
let sameNameIndex = {

    // 초기값(아예없을 때를 상정)
    // 이름은 빈값
    name: "",
    // 인덱스는 undifined 
    index : undefined

}

// 최대 인덱스 지정
const studentListMaxIndex = studentList.length - 1

// 저장할 배열들 지정
let sameNames = []

// 배열 최대수 지정
sameNames.length = studentListMaxIndex + 1

// 출력
console.log(sameNames)