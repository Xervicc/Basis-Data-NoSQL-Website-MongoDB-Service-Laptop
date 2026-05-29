document.getElementById('inputData').addEventListener('submit', submitForm);

function submitForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const no_tlp = document.getElementById('no_tlp').value;
    const keluhan = document.getElementById('keluhan').value;
    const currentDate = document.getElementById('currentDate').value;
    
    fetch('/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, no_tlp, keluhan, currentDate })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        alert('Data submitted successfully!');
        // Clear the form fields
        document.getElementById('name').value = '';
        document.getElementById('no_tlp').value = '';
        document.getElementById('keluhan').value = '';
        document.getElementById('currentDate').value = '';
        // Optionally, reset the date to current date
        var today = new Date();
        var day = String(today.getDate()).padStart(2, '0');
        var month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based
        var year = today.getFullYear();
        var currentDate = year + '-' + month + '-' + day;
        document.getElementById('currentDate').value = currentDate;
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error submitting data.');
    });
}
