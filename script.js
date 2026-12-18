const examples = {
  otp: {
    message: 'Gửi mã OTP cho anh để anh xác nhận đơn hàng giúp em nhé.',
    level: 'HIGH EVIDENCE', style: 'high', action: 'OTP disclosure',
    explanation: 'The sender directly requests a one-time code.',
  },
  link: {
    message: 'Đơn hàng của bạn đang chờ xác nhận, vui lòng mở liên kết đính kèm.',
    level: 'REVIEW', style: 'review', action: 'Open external link',
    explanation: 'The message asks the recipient to open a link whose destination is not verified.',
  },
  warning: {
    message: 'Ngân hàng sẽ không bao giờ yêu cầu bạn cung cấp mã OTP.',
    level: 'NO EVIDENCE', style: 'clear', action: 'Safety warning',
    explanation: 'The message warns against sharing a code and asks for no sensitive information.',
  },
};

const buttons = document.querySelectorAll('[data-example]');
const message = document.querySelector('#message');
const signal = document.querySelector('#signal');
const action = document.querySelector('#action');
const explanation = document.querySelector('#explanation');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const example = examples[button.dataset.example];
    for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
    message.textContent = example.message;
    signal.textContent = example.level;
    signal.className = `signal ${example.style}`;
    action.textContent = example.action;
    explanation.textContent = example.explanation;
  });
}
