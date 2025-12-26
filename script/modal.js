// Custom Modal Component for DramaWeb

const Modal = {
    // Show a modal with custom message and options
    show: function(options) {
        const {
            title = 'Notification',
            message = '',
            type = 'info', // 'info', 'success', 'warning', 'error'
            showCancel = false,
            confirmText = 'OK',
            cancelText = 'Cancel',
            onConfirm = null,
            onCancel = null,
            icon = null
        } = options;

        // Remove existing modal if any
        const existingModal = document.getElementById('dramaweb-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal overlay
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.id = 'dramaweb-modal-overlay';

        // Create modal container
        const modal = document.createElement('div');
        modal.className = `modal-container modal-${type}`;
        modal.id = 'dramaweb-modal';

        // Determine icon based on type if not provided
        let modalIcon = icon;
        if (!modalIcon) {
            switch(type) {
                case 'success':
                    modalIcon = renderIcon('Check');
                    break;
                case 'warning':
                    modalIcon = renderIcon('Info');
                    break;
                case 'error':
                    modalIcon = renderIcon('Info');
                    break;
                default:
                    modalIcon = renderIcon('Info');
            }
        }

        // Modal content
        modal.innerHTML = `
            <div class="modal-header">
                <div class="modal-icon-wrapper">
                    <span class="modal-icon">${modalIcon}</span>
                </div>
                <h3 class="modal-title">${title}</h3>
            </div>
            <div class="modal-body">
                <p class="modal-message">${message}</p>
            </div>
            <div class="modal-footer">
                ${showCancel ? `<button class="modal-btn modal-btn-cancel" id="modalCancelBtn">${cancelText}</button>` : ''}
                <button class="modal-btn modal-btn-confirm" id="modalConfirmBtn">${confirmText}</button>
            </div>
        `;

        // Append to body
        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        // Animate in
        setTimeout(() => {
            overlay.classList.add('active');
            modal.classList.add('active');
        }, 10);

        // Confirm button handler
        const confirmBtn = document.getElementById('modalConfirmBtn');
        confirmBtn.addEventListener('click', function() {
            if (onConfirm) {
                onConfirm();
            }
            Modal.hide();
        });

        // Cancel button handler
        if (showCancel) {
            const cancelBtn = document.getElementById('modalCancelBtn');
            cancelBtn.addEventListener('click', function() {
                if (onCancel) {
                    onCancel();
                }
                Modal.hide();
            });
        }

        // Close on overlay click
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                if (onCancel) {
                    onCancel();
                }
                Modal.hide();
            }
        });

        // Close on Escape key
        const escapeHandler = function(e) {
            if (e.key === 'Escape') {
                if (onCancel) {
                    onCancel();
                }
                Modal.hide();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    },

    // Hide modal
    hide: function() {
        const overlay = document.getElementById('dramaweb-modal-overlay');
        const modal = document.getElementById('dramaweb-modal');
        
        if (overlay && modal) {
            overlay.classList.remove('active');
            modal.classList.remove('active');
            
            setTimeout(() => {
                overlay.remove();
            }, 300);
        }
    },

    // Convenience methods
    success: function(message, title = 'Success', onConfirm = null) {
        this.show({
            title: title,
            message: message,
            type: 'success',
            onConfirm: onConfirm
        });
    },

    error: function(message, title = 'Error', onConfirm = null) {
        this.show({
            title: title,
            message: message,
            type: 'error',
            onConfirm: onConfirm
        });
    },

    warning: function(message, title = 'Warning', onConfirm = null) {
        this.show({
            title: title,
            message: message,
            type: 'warning',
            onConfirm: onConfirm
        });
    },

    info: function(message, title = 'Information', onConfirm = null) {
        this.show({
            title: title,
            message: message,
            type: 'info',
            onConfirm: onConfirm
        });
    },

    confirm: function(message, title = 'Confirm', onConfirm = null, onCancel = null) {
        this.show({
            title: title,
            message: message,
            type: 'warning',
            showCancel: true,
            confirmText: 'Yes',
            cancelText: 'No',
            onConfirm: onConfirm,
            onCancel: onCancel
        });
    }
};

// Make it globally available
window.Modal = Modal;

