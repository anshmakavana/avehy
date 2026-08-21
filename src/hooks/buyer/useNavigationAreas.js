import { useState } from "react";

const useNavigationAreas = () => {
    const [roomSelected, setRoomSelected] = useState({
        selected: false,
        which: "",
    });

    const handleRoomSelect = (roomName) => {
        setRoomSelected({
            selected: true,
            which: roomName,
        });
    };

    const handleGoBack = () => {
        setRoomSelected({
            selected: false,
            which: "",
        });
    };

    return { roomSelected, handleRoomSelect, handleGoBack }
}

export default useNavigationAreas