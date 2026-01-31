$(document).ready(function(){
  $(".timeline-item").click(function(){
    // إضافة كلاس "completed"
    $(this).toggleClass("completed");

    // تأثير حركة عند التغيير
    if($(this).hasClass("completed")){
      $(this).hide().fadeIn(600); // يظهر بتأثير Fade
    } else {
      $(this).hide().slideDown(600); // يرجع بتأثير Slide
    }
  });
});

$(document).ready(function(){
  $("#contactForm").submit(function(event){
    event.preventDefault(); // منع الإرسال الافتراضي

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#message").val().trim();

    if(name === "" || email === "" || message === ""){
      $("#formStatus").text("⚠️ الرجاء تعبئة جميع الحقول").css("color","red");
    } else if(!validateEmail(email)){
      $("#formStatus").text("⚠️ البريد الإلكتروني غير صالح").css("color","red");
    } else {
      $("#formStatus").text("✅ تم إرسال النموذج بنجاح").css("color","green");
      // هنا ممكن تضيف أي منطق إضافي (حفظ، إرسال...)
    }
  });

  function validateEmail(email) {
    let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
});

$(document).ready(function(){

  // بيانات المراحل والتكاليف (تقدر تعدلها براحتك)
  let costs = [
    { stage: "تقييم الأضرار", desc: "فحص المنزل وتحديد حجم الأضرار", price: 250 },
    { stage: "تنظيف وإزالة الركام", desc: "إزالة الأنقاض وتجهيز المكان للعمل", price: 600 },
    { stage: "ترميم أولي", desc: "إصلاحات أساسية لضمان السلامة", price: 1500 },
    { stage: "إعادة البناء", desc: "إعادة بناء الجدران والأسقف", price: 7000 },
    { stage: "التشطيب والتسليم", desc: "تشطيب نهائي وتسليم المنزل للأسرة", price: 2000 }
  ];

  // عرض البيانات في الجدول باستخدام Loop
  let tableContent = "";
  for(let i=0; i<costs.length; i++){
    tableContent += `
      <tr>
        <td>${costs[i].stage}</td>
        <td>${costs[i].desc}</td>
        <td>${costs[i].price}</td>
      </tr>
    `;
  }

  $("#costTable").html(tableContent);

});
$(document).ready(function(){
  $("#requestForm").submit(function(event){
    event.preventDefault(); // منع الإرسال الافتراضي

    // التحقق من الحقول المطلوبة
    let valid = true;
    $("#requestForm [required]").each(function(){
      if($(this).val().trim() === ""){
        valid = false;
      }
    });

    if(valid){
      $("#alertBox")
        .removeClass("d-none alert-danger")
        .addClass("alert-success")
        .text("✅ تم إرسال الطلب بنجاح");
      
      // إعادة تعيين الحقول بعد الإرسال
      $("#requestForm")[0].reset();
    } else {
      $("#alertBox")
        .removeClass("d-none alert-success")
        .addClass("alert-danger")
        .text("⚠️ الرجاء تعبئة جميع الحقول المطلوبة");
    }
  });
});

$(document).ready(function(){

  // تحميل البيانات من LocalStorage عند فتح الصفحة
  if(localStorage.getItem("name")) $("#name").val(localStorage.getItem("name"));
  if(localStorage.getItem("idNumber")) $("#idNumber").val(localStorage.getItem("idNumber"));
  if(localStorage.getItem("city")) $("#city").val(localStorage.getItem("city"));
  if(localStorage.getItem("damageType")) $("#damageType").val(localStorage.getItem("damageType"));
  if(localStorage.getItem("description")) $("#description").val(localStorage.getItem("description"));

  // حفظ البيانات عند الكتابة
  $("#name").on("input", function(){ localStorage.setItem("name", $(this).val()); });
  $("#idNumber").on("input", function(){ localStorage.setItem("idNumber", $(this).val()); });
  $("#city").on("change", function(){ localStorage.setItem("city", $(this).val()); });
  $("#damageType").on("change", function(){ localStorage.setItem("damageType", $(this).val()); });
  $("#description").on("input", function(){ localStorage.setItem("description", $(this).val()); });

  // عند الإرسال
  $("#requestForm").submit(function(event){
    event.preventDefault();

    let valid = true;
    $("#requestForm [required]").each(function(){
      if($(this).val().trim() === ""){
        valid = false;
      }
    });

    if(valid){
      $("#alertBox")
        .removeClass("d-none alert-danger")
        .addClass("alert-success")
        .text("✅ تم إرسال الطلب بنجاح");

      // تفريغ الحقول
      $("#requestForm")[0].reset();

      // مسح البيانات من LocalStorage
      localStorage.clear();

      // إخفاء الرسالة بعد 5 ثواني
      setTimeout(function(){
        $("#alertBox").addClass("d-none");
      }, 5000);

    } else {
      $("#alertBox")
        .removeClass("d-none alert-success")
        .addClass("alert-danger")
        .text("⚠️ الرجاء تعبئة جميع الحقول المطلوبة");
    }
  });
});
