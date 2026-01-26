//sidebar functionality
function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar.style.display === 'block') {
      sidebar.style.display = 'none';
    } else {
      sidebar.style.display = 'block';
    }
  }
  function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none';

  }

// Login form functionality
  
  function LoginButton() {
    const loginForm = document.querySelector('body');
    loginForm.style.display = 'none';
    
    
  }
  function LoginButton() {
    const loginForm = document.querySelector('.form-container');
    loginForm.style.display = 'block';
    
    
  }
  
  
  
  function closeLoginForm() {
    const loginForm = document.querySelector('.form-container');
    loginForm.style.display = 'none';
  }

 // BMI calculator functionality

  document.getElementById('bmi-form').addEventListener('submit', function (event) {
                event.preventDefault();
                const weight = parseFloat(document.getElementById('weight').value);
                const height = parseFloat(document.getElementById('height').value) / 100; // convert cm to meters
                if (height > 0) {
                    const bmi = weight / (height * height);
                    let category = '';
                    if (bmi < 18.5) {
                        category = 'Underweight';
                    } else if (bmi < 24.9) {
                        category = 'Normal weight';
                    } else if (bmi < 29.9) {
                        category = 'Overweight';
                    } else {
                        category = 'Obesity';
                    }
                    document.getElementById('result').innerText = `Your BMI is ${bmi.toFixed(2)} (${category})`;
                } else {
                    document.getElementById('result').innerText = 'Please enter a valid height.';
                }
            });