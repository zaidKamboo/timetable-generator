import { useDispatch, useSelector } from "react-redux";
import { addMessage, setLoading, setError } from "../../Store/slices/chatSlice";
import EmojiPicker from "emoji-picker-react";
import { memo, useEffect, useRef, useState } from "react";
import { GrAttachment } from "react-icons/gr";
import { IoSend } from "react-icons/io5";
import { RiEmotionHappyLine } from "react-icons/ri";

import { useSocket } from "../../Context/SocketProvider";

const MessageBar = () => {
    const [message, setMessage] = useState("");
    const [image, setImage] = useState(null);
    const emojiRef = useRef();
    const fileRef = useRef();
    const { socket, isConnected } = useSocket();
    const dispatch = useDispatch();
    const { selectedChatType, selectedChatData, userInfo } = useSelector((state) => state.chat);
    const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);

    const handleAddEmoji = (emoji) => {
        setMessage((msg) => msg + emoji.emoji);
    };

    const handleSendMessage = () => {
        if (selectedChatType === 'contact' && socket && isConnected) {
            const messageData = {
                sender: userInfo?._id,
                recipient: selectedChatData?._id,
                content: message,
                messageType: image ? 'image' : 'text',
                fileUrl: image || undefined,
            };
            socket.emit("sendMessage", messageData);
            dispatch(addMessage(messageData));
            setMessage("");
            setImage(null);
        }
    };

    useEffect(() => {
        function handleClickOutsideEmojiRef(e) {
            if (e.target instanceof Element && emojiRef.current && !emojiRef.current.contains(e.target)) {
                setEmojiPickerOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutsideEmojiRef);
        return () => {
            document.removeEventListener("mousedown", handleClickOutsideEmojiRef);
        };
    }, [emojiRef]);

    const handleAttachmentClick = () => {
        if (fileRef.current) {
            fileRef.current.click();
        }
    };

    const handleAttachmentChange = async (e) => {
        try {
            const file = e.target.files[0];
            if (!file) {
                alert("Please select an image to upload.");
                return;
            }

            dispatch(setLoading(true));
            const formData = new FormData();
            formData.append("image", file);

            const response = await fetch('/api/upload-image', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();
            dispatch(setLoading(false));

            if (result.success) {
                setImage(result.fileUrl);
            } else {
                dispatch(setError(result.message || "Failed to upload image."));
            }
        } catch (error) {
            console.error(error);
            dispatch(setLoading(false));
            dispatch(setError("An error occurred while uploading the image."));
        }
    };

    return (
        <div className="h-[10vh] w-full flex justify-center items-center ">
            <div className="flex-1 flex bg-gray-200 dark:bg-gray-800 rounded-full pr-5">
                <div className="relative pl-2 flex items-center justify-center" data-lenis-prevent>
                    <button
                        onClick={() => setEmojiPickerOpen((prev) => !prev)}
                        className="text-neutral-400 dark:text-neutral-300 focus:text-white transition-all duration-300 focus:outline-none rounded-full p-2"
                    >
                        <RiEmotionHappyLine className="text-2xl" />
                    </button>
                    {emojiPickerOpen &&
                        <div ref={emojiRef} className="absolute bottom-16 left-0">
                            <EmojiPicker theme="dark" open={emojiPickerOpen} onEmojiClick={handleAddEmoji} autoFocusSearch={false} />
                        </div>
                    }
                </div>
                <input
                    className="flex-1 p-4 pl-0 bg-transparent text-white dark:text-neutral-300 rounded-full focus:outline-none"
                    type="text"
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button
                    className="text-neutral-400 dark:text-neutral-300 focus:text-white transition-all duration-300 focus:outline-none rounded-full p-2"
                    onClick={handleAttachmentClick}
                >
                    <GrAttachment className="rotate-[-45deg] text-xl" />
                </button>
                <input
                    type="file"
                    ref={fileRef}
                    className="hidden"
                    onChange={handleAttachmentChange}
                    accept="image/*"
                />
            </div>
            <button
                onClick={handleSendMessage}
                className="text-white bg-green-600 hover:bg-green-700 focus:bg-green-700 p-4 transition-all duration-300 focus:outline-none rounded-full"
            >
                <IoSend className="text-xl" />
            </button>
        </div>
    );
};

export default memo(MessageBar);
