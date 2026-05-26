document
  .getElementById("leadForm")
  .addEventListener("submit", async function (e) {

    e.preventDefault();

    const caller_number =
      document.getElementById("caller_number").value;

    const first_name =
      document.getElementById("first_name").value;

    const last_name =
      document.getElementById("last_name").value;

    const state =
      document.getElementById("state").value;

    const caller_zip =
      document.getElementById("caller_zip").value;

    const caller_dob =
      document.getElementById("caller_dob").value;

    const url =
      `https://display.ringba.com/enrich/2861133262468678687` +
      `?caller_number=${caller_number}` +
      `&first_name=${first_name}` +
      `&last_name=${last_name}` +
      `&state=${state}` +
      `&caller_zip=${caller_zip}` +
      `&caller_dob=${caller_dob}`;

    try {

      const response = await fetch(url);

      const result = await response.text();

      console.log(result);

      alert("Lead Submitted Successfully");

    } catch (error) {

      console.error(error);

      alert("Something went wrong");

    }

});
