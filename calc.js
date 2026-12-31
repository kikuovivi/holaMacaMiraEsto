function alertMessage() {
  var numberImput = document.getElementById("numberInput").value;
  var numberImput2 = document.getElementById("numberInput2").value;
  var operationSelect = document.getElementById("t").value;

  if(numberImput === "" && numberImput2 === "") {
    alert("u forgor 2 add a number,, in both sides");
    return;
  }
  if (numberImput === "") {
    alert("u forgot 2 add the first bnumber");
    return;
  } if (numberImput2 === "") {
    alert("u forgot 2 add the second number");
    return;
  }

  switch (operationSelect){
    case "addOption":
      var result = parseFloat(numberImput) + parseFloat(numberImput2);
      alert(`dis trhe resut: ${result}`)
    break;
  case "subtractOption":
    var result = parseFloat(numberImput) - parseFloat(numberImput2);
    alert(`the resukt is....: ${result}`)
    break;
  case "multiplyOption":
     var result = parseFloat(numberImput) * parseFloat(numberImput2);
     alert(`ts the rsukt: ${result}`)
     break;
  case "divideOption":
    if (parseFloat(numberImput2) === 0) {
      alert("u cant divide by 0 u silly")
    } else {
      var result = parseFloat(numberImput) / parseFloat(numberImput2)
      alert(`th rewsult here: ${result}`)
    }
    break;
  default:
    alert("ok")
  }
}
