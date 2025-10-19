
document.getElementById('resumeForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Collect form data
    const data = new FormData(this);

    const fullName = data.get('fullName').trim();
    const email = data.get('email').trim();
    const phone = data.get('phone').trim();
    const address = data.get('address').trim();

    // Education
    const tenthSchool = data.get('tenthSchool').trim();
    const tenthBoard = data.get('tenthBoard').trim();
    const tenthYear = data.get('tenthYear').trim();
    const tenthGrade = data.get('tenthGrade').trim();

    const twelfthSchool = data.get('twelfthSchool').trim();
    const twelfthBoard = data.get('twelfthBoard').trim();
    const twelfthYear = data.get('twelfthYear').trim();
    const twelfthGrade = data.get('twelfthGrade').trim();

    const gradCollege = data.get('gradCollege').trim();
    const gradUniversity = data.get('gradUniversity').trim();
    const gradYear = data.get('gradYear').trim();
    const gradGrade = data.get('gradGrade').trim();

    // Experience
    const jobTitle = data.get('jobTitle').trim();
    const company = data.get('company').trim();
    const duration = data.get('duration').trim();
    const jobDetails = data.get('jobDetails').trim();

    // Skills
    const skills = data.get('skills').trim();

    // Simple validation
    if (!fullName || !email) {
        alert('Full Name and Email are required!');
        return;
    }

    // Build Preview HTML
    let previewHTML = `
        <h3>${fullName}</h3>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Address:</strong> ${address}</p>

        <h4>Education</h4>
        <ul>
          <li><strong>10th / Secondary School:</strong> ${tenthSchool}, Board: ${tenthBoard}, Year: ${tenthYear}, Grade: ${tenthGrade}</li>
          <li><strong>12th / Higher Secondary:</strong> ${twelfthSchool}, Board: ${twelfthBoard}, Year: ${twelfthYear}, Grade: ${twelfthGrade}</li>
          <li><strong>Graduation / Degree:</strong> ${gradCollege}, University: ${gradUniversity}, Year: ${gradYear}, Grade: ${gradGrade}</li>
        </ul>

        <h4>Experience</h4>
        <p>${jobTitle ? `<strong>Job Title:</strong> ${jobTitle}<br>` : ''}${company ? `<strong>Company:</strong> ${company}<br>` : ''}${duration ? `<strong>Duration:</strong> ${duration}<br>` : ''}${jobDetails ? `<strong>Details:</strong> ${jobDetails}` : ''}</p>

        <h4>Skills</h4>
        <p>${skills}</p>
    `;

    document.getElementById('preview').innerHTML = previewHTML;
});