// const form =document.getElementById("studentForm");
// const msg = document.getElementById("success")

function registerstudent(){
  const form = document.getElementById("studentForm"); 
  const student = {
    regDate: form.regdate.value,
    firstName: form.firstName.value,
    lastName: form.lastName.value,
    sex: form.sex.value,
    dob: form.dob.value,
    pob: form.pob.value,
    mother: form.motherName.value,
    father: form.fatherName.value,
    contact: form.contact.value,
    photo: form.photo.files[0]?.name || ""
  };
  const all = JSON.parse(localStorage.getItem("studens") || "[]");
  all.push(student);
  localStorage.setItem("students",JSON.stringify(all));

  const msg = document.getElementById("successMsg").textContent ="student registered successfully✅";
  form.reset();
  setInterval(() => document.getElementById("successMsg").textContent="",8000);

}