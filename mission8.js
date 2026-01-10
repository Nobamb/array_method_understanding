//  기초 데이터 두 개의 명단을 합쳐 전체 학생 명단을 만들려고 합니다. 두 명단을 결합하는 코드를 작성하시오.

// 기초데이터 2개 가져오기
import studentList from "./data/studentList.js";
import pokemonList from "./data/pokemonList.js";

// 기존 studentList에 pokemonList를 추가(concat)
const allList = studentList.concat(pokemonList)
// 출력
console.log(allList)