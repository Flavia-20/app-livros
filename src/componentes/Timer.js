import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Importa o hook useNavigate

function Timer() {
    const [tempoDecorridoEmSegundos, setTempoDecorridoEmSegundos] = useState(5);

    const navigate = useNavigate(); // Inicializa o hook useNavigate

    useEffect(() => {
        const contagemRegressiva = () => {
            setTempoDecorridoEmSegundos(prevTempo => {
                if (prevTempo === 0) {
                    //alert(intervaloId);
                    navigate('../pages/Login'); // Redireciona para a nova página
                    
                    return 0; // Retorna 0 para garantir que o estado seja atualizado
                }
                return prevTempo - 1;
            });
        };

        const intervaloId = setInterval(contagemRegressiva, 1000);

        // Função de limpeza para quando o componente é desmontado
        return () => clearInterval(intervaloId);
    }, [navigate]); // Executa apenas uma vez quando o componente é montado

    return (
        <div>
            <p>Tempo restante: {tempoDecorridoEmSegundos} segundos</p>
        </div>
    );


}

export default Timer
