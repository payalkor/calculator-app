let sec = "",
  op = "",
  fist = "";

function pass(v) {
  document.getElementById("idd").value += v;
  //  fist=document.getElementById("idd").value;
  //  document.getElementById("idd").value="";
}
function opra(o) {
  fist = document.getElementById("idd").value;
  op = o;
  document.getElementById("idd").value = op;
  document.getElementById("idd").value = "";
}
function calcuu() {
  let valu, res;
  sec = document.getElementById("idd").value;

  document.getElementById("idd").value = "";
  if (op === "+") {
    res = Number(fist) + Number(sec);
    //  document.getElementById("idd").value=res;
  } else if (op === "-") {
    res = Number(fist) - Number(sec);
    // document.getElementById("idd").value=res;
  } else if (op === "*") {
    res = Number(fist) * Number(sec);
  } else if (op === "/") {
    if (Number(fist) == 0) {
      res = "";
      document.getElementById("idd").value = res;
    } else {
      res = Number(fist) / Number(sec);
    }
  } else if (op === "%") {
    res = Number(fist) % Number(sec);
  }
  document.getElementById("idd").value = res;

  fist = "";
  sec = "";
  op = "";
  res = "";
}
function clearr() {
  res = "";
  document.getElementById("idd").value = res;
}
