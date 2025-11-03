(async function(){
  const data= await fetch("./src/data.json")
  const res = await data.json()

  let employee = res;
  let selectedEmployeeId = employee[0].id;
  let selectedEmployee= employee[0];

  const employeeList =  document.querySelector(".employees__names--list");
  const employeeInfo = document.querySelector(".employees__single--info");
  
  const createEmployee = document.querySelector(".createEmployee");
  const addEmployeemodal = document.querySelector(".addEmployee");
  const addEmployeeForm = document.querySelector(".addEmployee_create");

  createEmployee.addEventListener("click",()=>{
    addEmploeeModel.style.display ="flex";
  });

  addEmployeemodal.addEventListener("click", (e)=> {
    if(e.target.className === "addEmployee"){
      addEmployeemodal.style.display = "none" ;
    }
  });

  const dobInput = document.querySelector(".addEmployee_create--dob");
  doInput.max = `${new Date().getFullYear() -18}-${new Date().toISOString().slice(5, 10)}`
})

addEmployeeForm.addEventListener("submit",(e) => {
  e.preventDefault();
  const formData = new FormData(addEmployeeForm);
  const values = [...formData.entries()];
  let empData = {};
  values.forEach((val) => {
    empData[val[0]] = val[1];
  })
  empData.id = employee[employee.length -1].id + 1;
  empData.age = new Date().getFullYear() - parseInt(empData.dob.slice(0,4), 10);

  empData.imageUrl = empData.imageUrl || "https://cdn-icons-png.flaticon.com/512/0/93.png"
  employee.push(empData);
  renderEmployee();
  addEmployeeForm.reset();
  addEmploeeModel.style.display = "none";

});

employeeList.addEventListener("click", (e) => {
  if(e.target.tagName === "SPAN" && selectedEmployeeId != e.target.id){
    selectedEmployeeId = e.target.id;
    renderEmployee();
    renderSingleEmployee();
  }
  //line 61
})