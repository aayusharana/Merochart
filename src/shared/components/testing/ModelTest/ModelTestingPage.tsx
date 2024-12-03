import React, { useState } from 'react';
import ModalView from '../../Modal/ModelType';

const ModelTestingPage: React.FC = () => {
  const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);
  const [isLargeModalOpen, setIsLargeModalOpen] = useState(false);
  const [isCustomFooterModalOpen, setIsCustomFooterModalOpen] = useState(false);
  const [isAnimationModalOpen, setIsAnimationModalOpen] = useState(false);

  return (
    <div className="model-testing-page" style={{ padding: '20px' }}>
      <h1>Reusable Modal Testing Page</h1>

      {/* Basic Modal Example */}
      <button
        className="test-button"
        onClick={() => setIsBasicModalOpen(true)}
        style={{ marginRight: '10px', padding: '10px 15px', cursor: 'pointer' }}
      >
        Open Basic Modal
      </button>
      <ModalView
        open={isBasicModalOpen}
        onCancel={() => setIsBasicModalOpen(false)}
        title="Basic Modal"
        content={<p>This is a basic modal with default settings.</p>}
      />

      {/* Large Modal Example */}
      <button
        className="test-button"
        onClick={() => setIsLargeModalOpen(true)}
        style={{ marginRight: '10px', padding: '10px 15px', cursor: 'pointer' }}
      >
        Open Large Modal
      </button>
      <ModalView
        open={isLargeModalOpen}
        onCancel={() => setIsLargeModalOpen(false)}
        title="Large Modal"
        size="large"
        content={
          <p>
            This is a large modal. You can pass a `size` prop to control the dimensions of
            the modal.
          </p>
        }
      />

      {/* Modal with Custom Footer */}
      <button
        className="test-button"
        onClick={() => setIsCustomFooterModalOpen(true)}
        style={{ marginRight: '10px', padding: '10px 15px', cursor: 'pointer' }}
      >
        Open Modal with Custom Footer
      </button>
      <ModalView
        open={isCustomFooterModalOpen}
        onCancel={() => setIsCustomFooterModalOpen(false)}
        title="Custom Footer Modal"
        content={<p>This modal has a custom footer with additional actions.</p>}
        footer={
          <div>
            <button
              className="modal-btn modal-btn-secondary"
              onClick={() => setIsCustomFooterModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className="modal-btn modal-btn-primary"
              onClick={() => alert('Action Confirmed!')}
            >
              Confirm
            </button>
          </div>
        }
      />

      {/* Modal with Custom Animation */}
      <button
        className="test-button"
        onClick={() => setIsAnimationModalOpen(true)}
        style={{ marginRight: '10px', padding: '10px 15px', cursor: 'pointer' }}
      >
        Open Modal with Custom Animation
      </button>
      <ModalView
        open={isAnimationModalOpen}
        onCancel={() => setIsAnimationModalOpen(false)}
        title="Animated Modal"
        animationType="zoom"
        content={
          <p>
            This modal demonstrates a custom animation. The animation type is set to
            "zoom."
          </p>
        }
      />
    </div>
  );
};

export default ModelTestingPage;
