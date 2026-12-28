// 한글은 두 칸, 영문은 한 칸으로 센다.
function columns(text) {
  return text.replace(/[가-힣]/g, "##").length
}

console.log(columns("물불"))  // 4
console.log(columns("ABCD"))  // 4
