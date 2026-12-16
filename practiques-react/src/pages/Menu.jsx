import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function MenuDatos(){
    const{user, logout} = useAuth();
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState('publicas'); 
    const [activeModal, setActiveModal] = useState(null); 
    const [joinMode, setJoinMode] = useState('code'); 
    const [addFriendMode, setAddFriendMode] = useState('username');
    const [settingsTab, setSettingsTab] = useState('general');
    const [roomVisibility, setRoomVisibility] = useState('publica');

    const publicRooms = [
        { id: 'PUB-104', name: 'Partida Rápida #01', host: 'Kairo_99', mode: 'Modo Supervivencia', players: '4 / 6 jugadores', status: 'Abierta' },
        { id: 'PUB-207', name: 'Chill & Amigos', host: 'LunaStar', mode: 'Modo Libre', players: '2 / 8 jugadores', status: 'Abierta' },
        { id: 'PUB-309', name: 'Desafío del Vacío', host: 'ShadowFox', mode: 'Modo Difícil', players: '5 / 6 jugadores', status: 'En curso' },
    ];
    return(
        
    )
}