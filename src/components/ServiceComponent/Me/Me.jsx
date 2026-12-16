
import React, { useState } from 'react';

const Me = () => {
  const [show, setShow] = useState(false);

  const hideDetails = () => {
    setShow(false);
  };

  const showDetails = () => {
    setShow(true);
  };

  return (
    <div>

      {!show && (
        <button onClick={showDetails}>Show</button>
      )}

      {show && (
        <div>
          <h3>Hi, Welcome!</h3>
          <p>This is my details section.</p>

          <button onClick={hideDetails}>Hide</button>
        </div>
      )}

      {!show && (<div> Hi ,WelCome to dev</div>
      )}
      {show &&(<div>Welcome...</div>)}

    </div>
  );
};

export default Me;
