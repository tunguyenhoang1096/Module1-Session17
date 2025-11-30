let form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); //ngăn chặn mặc định của form
  let emailValue = form.email.value;
  let passwordValue = form.password.value;
  //   console.log(emailValue);
  //   console.log(passwordValue);
  if (emailValue === "huanrose@gmail.com" && passwordValue === "123456") {
    alert("Đăng nhập thành công");
  } else {
    alert("Đăng nhập thất bại");
  }
  //reset dữ liệu sau khi submit
  form.email.value = "";
  form.password.value = "";
  //   form.reset();
});
