// ----- Helper: show output in a given container -----
function showOutput(id, message) {
    document.getElementById(id).textContent = message;
}

// ----- 1. getElementById -----
document.getElementById('btnGetId').addEventListener('click', function() {
    const el = document.getElementById('target1');
    showOutput('output1', '✅ Found text: "' + el.textContent.trim() + '"');
});

// ----- 2. querySelector -----
document.getElementById('btnQueryFirst').addEventListener('click', function() {
    const first = document.querySelector('.demo-box');
    if (first) {
        showOutput('output2', '🔹 First .demo-box text: "' + first.textContent.trim() + '"');
    } else {
        showOutput('output2', 'No .demo-box found.');
    }
});

// ----- 3. querySelectorAll -----
document.getElementById('btnQueryAll').addEventListener('click', function() {
    const all = document.querySelectorAll('.demo-box');
    const count = all.length;
    if (count > 0) {
        const texts = Array.from(all).map(el => '"' + el.textContent.trim() + '"').join(', ');
        showOutput('output3', '🔹 Found ' + count + ' boxes: ' + texts);
    } else {
        showOutput('output3', 'No .demo-box found.');
    }
});

// ----- 4. getElementsByClassName -----
document.getElementById('btnGetClass').addEventListener('click', function() {
    const elements = document.getElementsByClassName('highlight-text');
    const count = elements.length;
    if (count > 0) {
        const texts = Array.from(elements).map(el => '"' + el.textContent.trim() + '"').join(', ');
        showOutput('output4', '📚 Found ' + count + ' elements: ' + texts);
    } else {
        showOutput('output4', 'No elements with class "highlight-text" found.');
    }
});

// ----- 5. getElementsByTagName -----
document.getElementById('btnGetTag').addEventListener('click', function() {
    const items = document.getElementsByTagName('li');
    const count = items.length;
    if (count > 0) {
        const texts = Array.from(items).map(el => '"' + el.textContent.trim() + '"').join(', ');
        showOutput('output5', '🏷️ Found ' + count + ' &lt;li&gt; tags: ' + texts);
    } else {
        showOutput('output5', 'No &lt;li&gt; tags found.');
    }
});

// ----- 6. createElement + appendChild -----
document.getElementById('btnAddItem').addEventListener('click', function() {
    const list = document.getElementById('dynamicList');
    const newItem = document.createElement('li');
    const count = list.children.length + 1;
    newItem.textContent = 'Item ' + count + ' (dynamic)';
    list.appendChild(newItem);
    showOutput('output6', '✅ Added item #' + count);
});

// ----- 7. textContent vs innerHTML -----
const demoDiv = document.getElementById('demoText');
document.getElementById('btnSetText').addEventListener('click', function() {
    demoDiv.textContent = 'This is <strong>plain text</strong> — tags are escaped.';
    showOutput('output7', '✅ Used .textContent (HTML tags are NOT rendered)');
});
document.getElementById('btnSetHTML').addEventListener('click', function() {
    demoDiv.innerHTML = 'This is <span style="color:#e94560;font-weight:bold;">HTML</span> — tags are rendered!';
    showOutput('output7', '✅ Used .innerHTML (HTML tags ARE rendered)');
});
document.getElementById('btnReset').addEventListener('click', function() {
    demoDiv.innerHTML = '<span style="color: #e94560;">This is original content.</span>';
    showOutput('output7', '↩️ Reset to original.');
});

// ----- 8. addEventListener (events) -----
const output8 = document.getElementById('output8');
document.getElementById('btnClickMe').addEventListener('click', function() {
    output8.textContent = '🖱️ Button was clicked!';
});
document.getElementById('eventInput').addEventListener('keyup', function() {
    output8.textContent = '⌨️ You typed: "' + this.value + '" (keyup event)';
});
document.getElementById('eventDemoBox').addEventListener('mouseenter', function() {
    output8.textContent = '🐭 Mouse entered the box!';
});
document.getElementById('eventDemoBox').addEventListener('mouseleave', function() {
    output8.textContent = '🐭 Mouse left the box.';
});

// ----- 9. classList -----
const classBox = document.getElementById('classBox');
document.getElementById('btnAddClass').addEventListener('click', function() {
    classBox.classList.add('active');
    showOutput('output9', '✅ Added class "active"');
});
document.getElementById('btnRemoveClass').addEventListener('click', function() {
    classBox.classList.remove('active');
    showOutput('output9', '✅ Removed class "active"');
});
document.getElementById('btnToggleClass').addEventListener('click', function() {
    classBox.classList.toggle('active');
    const has = classBox.classList.contains('active');
    showOutput('output9', '🔄 Toggled class "active". Now present? ' + has);
});

// ----- 10. style property -----
const styleBox = document.getElementById('styleBox');
document.getElementById('btnRed').addEventListener('click', function() {
    styleBox.style.backgroundColor = '#fee2e2';
    styleBox.style.borderColor = '#ef4444';
    styleBox.style.color = '#991b1b';
    showOutput('output10', '🔴 Made red.');
});
document.getElementById('btnBlue').addEventListener('click', function() {
    styleBox.style.backgroundColor = '#dbeafe';
    styleBox.style.borderColor = '#3b82f6';
    styleBox.style.color = '#1e3a8a';
    showOutput('output10', '🔵 Made blue.');
});
document.getElementById('btnResetStyle').addEventListener('click', function() {
    styleBox.style.backgroundColor = '';
    styleBox.style.borderColor = '';
    styleBox.style.color = '';
    showOutput('output10', '↩️ Reset styles to default.');
});

// ----- 11. document.title -----
const originalTitle = document.title;
document.getElementById('btnChangeTitle').addEventListener('click', function() {
    document.title = '🎉 New Title!';
    showOutput('output11', '✅ Page title changed to "🎉 New Title!"');
});
document.getElementById('btnResetTitle').addEventListener('click', function() {
    document.title = originalTitle;
    showOutput('output11', '↩️ Page title reset to "' + originalTitle + '"');
});

// ----- 12. document.body -----
document.getElementById('btnChangeBg').addEventListener('click', function() {
    document.body.style.backgroundColor = '#fef9e7';
    showOutput('output12', '🟡 Background changed to light yellow.');
});
document.getElementById('btnResetBg').addEventListener('click', function() {
    document.body.style.backgroundColor = '';
    showOutput('output12', '↩️ Background reset to default.');
});

// ----- 13. document.cookie -----
document.getElementById('btnSetCookie').addEventListener('click', function() {
    const now = new Date();
    now.setTime(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    document.cookie = 'testCookie=HelloWorld; expires=' + now.toUTCString() + '; path=/';
    showOutput('output13', '🍪 Cookie "testCookie=HelloWorld" set (expires in 7 days).');
});
document.getElementById('btnGetCookie').addEventListener('click', function() {
    const cookieValue = document.cookie
        .split('; ')
        .find(row => row.startsWith('testCookie='))
        ?.split('=')[1] || 'not found';
    showOutput('output13', '🍪 Cookie value: "' + cookieValue + '"');
});

// ----- 14. document.forms -----
document.getElementById('btnShowFormData').addEventListener('click', function() {
    const form = document.forms['testForm'];
    if (form) {
        const input = form.elements['username'];
        const value = input ? input.value || '(empty)' : '(not found)';
        showOutput('output14', '📋 Form name: "' + form.name + '", Username: "' + value + '"');
    } else {
        showOutput('output14', 'Form not found.');
    }
});

// ----- 15. document.URL & document.domain -----
document.getElementById('btnShowURL').addEventListener('click', function() {
    showOutput('output15', '🔗 Full URL: ' + document.URL);
});
document.getElementById('btnShowDomain').addEventListener('click', function() {
    showOutput('output15', '🌐 Domain: ' + document.domain);
});