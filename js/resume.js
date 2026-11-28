// Resume Custom Scripts

AOS.init({
    duration: 1000,
    once: true
});

document.addEventListener('DOMContentLoaded', () => {
    const mainDownloadBtn = document.getElementById('downloadActionBtn');
    let autoDismissTimeout;

    function initToastEvents(toast) {
        if (!toast || toast.dataset.initialized === 'true') return;
        toast.dataset.initialized = 'true';

        const closeBtn = toast.querySelector('#closeToastBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dismissToast(toast);
            });
        }

        const viewBtn = toast.querySelector('#toastViewBtn');
        if (viewBtn) {
            viewBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                window.open('Resume-2026.pdf', '_blank');
                dismissToast(toast);
            });
        }

        const downloadBtn = toast.querySelector('#toastDownloadBtn');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const downloadLink = document.createElement('a');
                downloadLink.href = 'Resume-2026.pdf';
                downloadLink.download = 'Resume-2026.pdf';
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
                dismissToast(toast);
            });
        }

        toast.addEventListener('click', (e) => {
            if (e.target.closest('#closeToastBtn') || e.target.closest('.toast-choice-btn')) {
                return;
            }
            clearTimeout(autoDismissTimeout);
            showChoices(toast);
        });
    }

    function showChoices(toast) {
        const choices = toast.querySelector('#toastChoices');
        const subText = toast.querySelector('.resume-toast-sub');
        if (choices && (choices.style.display === 'none' || !choices.style.display)) {
            choices.style.display = 'flex';
            if (subText) {
                subText.innerHTML = 'Select an action to proceed:';
            }
        }
    }

    function dismissToast(toast) {
        clearTimeout(autoDismissTimeout);
        if (toast) {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.style.display = 'none';
            }, 500);
        }
    }

    function showChoiceToast(immediateChoices = false) {
        let toast = document.getElementById('resumeToast');
        
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'resume-toast';
            toast.id = 'resumeToast';
            
            toast.innerHTML = `
                <button class="resume-toast-close" id="closeToastBtn" aria-label="Close notification">&times;</button>
                <div class="resume-toast-header">
                    <div class="resume-toast-title">📄 Open my CV / Resume PDF</div>
                </div>
                <div class="resume-toast-sub">Click here to view or download my full CV / Resume PDF ⬇️</div>
                <div class="resume-toast-choices" id="toastChoices" style="display: none;">
                    <button class="toast-choice-btn view-btn" id="toastViewBtn"><i class="fas fa-eye"></i> View</button>
                    <button class="toast-choice-btn download-btn" id="toastDownloadBtn"><i class="fas fa-download"></i> Download</button>
                </div>
                <div class="toast-arrow-bounce"><i class="fas fa-arrow-down"></i></div>
            `;
            document.body.appendChild(toast);
        }

        toast.style.display = 'flex';
        initToastEvents(toast);

        setTimeout(() => {
            toast.classList.add('show');
        }, 50);

        if (immediateChoices) {
            clearTimeout(autoDismissTimeout);
            showChoices(toast);
        } else {
            clearTimeout(autoDismissTimeout);
            autoDismissTimeout = setTimeout(() => {
                dismissToast(toast);
            }, 15000);
        }
    }

    // Bind events for existing toast element in HTML
    const existingToast = document.getElementById('resumeToast');
    if (existingToast) {
        initToastEvents(existingToast);
        autoDismissTimeout = setTimeout(() => {
            dismissToast(existingToast);
        }, 15000);
    } else {
        setTimeout(() => {
            showChoiceToast(false);
        }, 1500);
    }

    // Floating download button listener
    if (mainDownloadBtn) {
        mainDownloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showChoiceToast(true);
        });
    }
});
