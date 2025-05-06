 import { useState, useCallback } from 'react';
import JSONCreator from './components/JSONCreator';

const App = () => {
  const [jsonStructure, setJsonStructure] = useState({});
  const [jsonOutput, setJsonOutput] = useState('');

  const handleDataChange = useCallback((id, key, value, children) => {
    setJsonStructure({ [key]: value, children });
  }, []);

  const handleGetJSON = () => {
    setJsonOutput(JSON.stringify(jsonStructure, null, 2));
  }
    // 2 -> indentation for readability
    
    // null -> for replacing existing some of the values of passing object 
   // Using a replacer to remove 'password'
    // console.log(JSON.stringify(user, (key, value) => {
    //   if (key === "password") return undefined;
    //   return value;
    // }, 2));

  return (
    <div className='container'>
      <JSONCreator
        id={0}
        data={jsonStructure}
        onDataChange={handleDataChange}
      />
      <button className='get-json-button' onClick={handleGetJSON}>
        Get JSON
      </button>
      <div>
        <textarea readOnly value={jsonOutput} rows='10' cols='50' />
      </div>
    </div>
  );
};

export default App;
