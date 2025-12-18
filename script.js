function getPoints(value) {
    switch (value) {
        case 'nice' :
            return 1
        case 'naughty' :
            return -1
       default :
        return -1
    }
}

function checkNaughtyOrNice() {
    const q1 = document.getElementById('q1').value
    const q2 = document.getElementById('q2').value
    const q3 = document.getElementById('q3').value
    const q4 = document.getElementById('q4').value
    const q5 = document.getElementById('q5').value
    const q6 = document.getElementById('q6').value
    const q7 = document.getElementById('q7').value
    const q8 = document.getElementById('q8').value

const score = getPoints(q1) + getPoints(q2) + getPoints(q3) + getPoints(q4) + getPoints(q5) + getPoints(q6) + getPoints(q7) + getPoints(q8)

if (score > 3.5) {
    alert('nice rhyme')
} else  {
    alert('naughty rhyme')
}
}