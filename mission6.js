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
let secondNames = []

// 배열 최대수 지정
secondNames.length = studentListMaxIndex + 1

// // 출력
// console.log(sameNames)


// map을 통해 studentList에 sameNames에 이름들 지정
// 성 제외, 이름만

studentList.map((element,idx)=> {

    // 성빼고 이름
    let secondName = ""
    // 두번째 이름부터 지정
    for(let i =1; i < 3; i++){
        // 성제외하고 secondName에
        // 문자 하나씩 추가
        secondName += element[i]
    }

    // 동일한 인덱스에 이름 추가
    secondNames[idx] = secondName

})

// // secondNames 출력
// console.log(secondNames)


// foreach를 통해 secondNames 배열 내 값 가져오고
// 그 값의 인덱스보다 더 높은 인덱스 중,
// 값이 같은 것을 sameNameIndex로 추가
secondNames.forEach((element, idx) => {

    // idx보다 큰 인덱스, idx2를 점검하고
    // element값이 idx2의 배열 위치의 값과 동일할 때
    // sameNameIndex에 name, idx추가
    for(let idx2= idx+1; idx2 < studentListMaxIndex; idx2++){

        if(element === secondNames[idx2]){
            sameNameIndex.name = element
            sameNameIndex.index = idx2
        }
            

    }

})


// sameNameIndex 출력
console.log(sameNameIndex)