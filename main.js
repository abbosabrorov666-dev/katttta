var suz = prompt("so'z");
  var suz1 = suz[0];
  var suz2 = suz.slice(1);
  if (suz1 === suz1.toUpperCase()) {
    console.log(suz1.toLowerCase() + suz2);
  } else {
    console.log(suz1.toUpperCase() + suz2);
  }