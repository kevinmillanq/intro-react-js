import { useState } from 'react';
function MiContador() {
const [count, setCount] = useState(0);
const incrementar = () => setCount(count + 1);
const decrementar = () => setCount(count - 1);
const resetear = () => setCount(0);
return (
<div style={{ textAlign: 'center' }}>
<h3>Valor actual: {count}</h3>
<button onClick={incrementar}>
Incrementar</button>
<button onClick={decrementar}>
Decrementar</button>
<button onClick={resetear}>
Resetear</button>
</div>
);
}

export default MiContador;