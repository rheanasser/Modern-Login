const form = document.querySelector('.login-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = form.querySelector('input[type="text"]').value;
    const password = form.querySelector('input[type="password"]').value;

    if(username === "admin" && password === "1234") {
        alert("تم تسجيل الدخول بنجاح!");
    } else {
        alert("خطأ في اسم المستخدم أو كلمة المرور");
    }
});
