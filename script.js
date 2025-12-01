document.addEventListener('DOMContentLoaded', () => {
    // Tab Switching Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');

            resetDisplay();
        });
    });

    function resetDisplay() {
        document.getElementById('result-display').textContent = '...';
        document.getElementById('steps-container').innerHTML = '';
        document.getElementById('steps-container').classList.remove('active');
        document.getElementById('loading').classList.remove('active');
    }

    function displayResult(text) {
        const resultBox = document.getElementById('result-display');
        resultBox.textContent = text;
    }

    // Simulated Async Calculation with Steps
    async function performCalculation(steps, calculationFn) {
        resetDisplay();
        const loading = document.getElementById('loading');
        const stepsContainer = document.getElementById('steps-container');

        loading.classList.add('active');
        stepsContainer.innerHTML = '';
        stepsContainer.classList.add('active');

        // Show steps one by one
        for (let i = 0; i < steps.length; i++) {
            await new Promise(r => setTimeout(r, 800)); // Delay for effect

            const stepDiv = document.createElement('div');
            stepDiv.className = 'step-item';
            stepDiv.innerHTML = `
                <div class="step-icon">${i + 1}</div>
                <div class="step-text">${steps[i]}</div>
            `;
            stepsContainer.appendChild(stepDiv);
        }

        await new Promise(r => setTimeout(r, 500)); // Final delay
        loading.classList.remove('active');

        try {
            const result = calculationFn();
            displayResult(result);
        } catch (error) {
            displayResult('Error: ' + error.message);
        }
    }

    // --- Derivative Logic ---
    document.getElementById('btn-deriv').addEventListener('click', () => {
        const expression = document.getElementById('deriv-expression').value;
        const variable = document.getElementById('deriv-variable').value || 'x';

        if (!expression) {
            displayResult('Mohon masukkan fungsi.');
            return;
        }

        const steps = [
            `Menganalisis fungsi f(${variable}) = ${expression}`,
            `Menerapkan aturan turunan (Power Rule / Chain Rule)`,
            `Menyederhanakan hasil turunan`
        ];

        performCalculation(steps, () => {
            const result = math.derivative(expression, variable);
            return result.toString();
        });
    });

    // --- Integral Logic (Definite) ---
    function simpsonsRule(f, a, b, n = 100) {
        if (n % 2 !== 0) n++;
        const h = (b - a) / n;
        let sum = f(a) + f(b);

        for (let i = 1; i < n; i++) {
            const x = a + i * h;
            sum += (i % 2 === 0 ? 2 : 4) * f(x);
        }

        return (h / 3) * sum;
    }

    document.getElementById('btn-int').addEventListener('click', () => {
        const expressionStr = document.getElementById('int-expression').value;
        const a = parseFloat(document.getElementById('int-start').value);
        const b = parseFloat(document.getElementById('int-end').value);

        if (!expressionStr || isNaN(a) || isNaN(b)) {
            displayResult('Mohon lengkapi input.');
            return;
        }

        const steps = [
            `Menentukan batas integral dari ${a} sampai ${b}`,
            `Membagi area di bawah kurva menjadi partisi kecil`,
            `Menggunakan Metode Simpson untuk aproksimasi`,
            `Menjumlahkan luas area`
        ];

        performCalculation(steps, () => {
            const f = math.compile(expressionStr);
            const f_eval = (xVal) => f.evaluate({ x: xVal });
            const result = simpsonsRule(f_eval, a, b);
            return result.toFixed(5);
        });
    });

    // --- Power Logic ---
    document.getElementById('btn-pow').addEventListener('click', () => {
        const base = parseFloat(document.getElementById('pow-base').value);
        const exponent = parseFloat(document.getElementById('pow-exponent').value);

        if (isNaN(base) || isNaN(exponent)) {
            displayResult('Mohon masukkan angka valid.');
            return;
        }

        const steps = [
            `Mengidentifikasi basis = ${base}`,
            `Mengidentifikasi pangkat = ${exponent}`,
            `Menghitung ${base} dikalikan sebanyak ${exponent} kali`
        ];

        performCalculation(steps, () => {
            return math.pow(base, exponent).toString();
        });
    });
});
