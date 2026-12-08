import React from 'react';
import '../css/footer.css';
import TasklyLogo from '../../public/icons/tasklyLogo';
const Footer = () => {
  return (
    <div className="footer">
      <footer className="container flex justify-between">
        <TasklyLogo white />
        <p>&#169; todos os direitos reservados</p>
      </footer>
    </div>
  );
};

export default Footer;
