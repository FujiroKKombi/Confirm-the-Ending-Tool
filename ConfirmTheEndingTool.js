function confirmEnding (str1, str2) {
  let lengStr2 = str2.length;
  let sliceStr1 = str1.slice(-lengStr2);
  if (sliceStr1 == str2) {
    return true;
  } else {
    return false;
  }
}