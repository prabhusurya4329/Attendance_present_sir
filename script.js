function generateStudentList() {
  const year = document.getElementById("year").value;
  const dept = document.getElementById("department").value;
  if (!year || !dept) { alert("⚠ Select both Year and Department!"); return; }

  document.getElementById("classInfo").textContent = `Class: ${year} - ${dept}`;

  const yearMap = { "I": "25", "II": "24", "III": "23", "IV": "22" };
  const deptMap = { "CSE":"05","CSE(CS)":"46","CSE(DS)":"44","CSE(AI)":"43","CSE(AI&ML)":"42","ECE":"04","IT":"12","Mech":"03","EEE":"02","CE":"01" };

  const yearCode = yearMap[year];
  const deptCode = deptMap[dept];
  const collegeCode = "a31a";

  // Base for real student ID
  let baseYearPrefix;
  switch(year) {
    case "IV": baseYearPrefix = "22a31a46"; break;
    case "III": baseYearPrefix = "23a31a46"; break;
    case "II": baseYearPrefix = "24a31a46"; break;
    case "I": baseYearPrefix = "25a31a46"; break;
  }

  // Build list
  let idListHTML = "";
  for (let i = 1; i <= 51; i++) {
    const rollNo = i.toString().padStart(2, "0");
    const genId = `${yearCode}${collegeCode}${deptCode}${rollNo}`; // shown to faculty
    const realId = `${baseYearPrefix}${rollNo}`; // actual student ID used for submission

    idListHTML += `
      <label>
        ${genId}
        <input type="checkbox" name="attendance" value="${realId}">
      </label>
    `;
  }

  document.getElementById("idList").innerHTML = idListHTML;
  document.getElementById("attendanceResult").innerHTML = "";
}
