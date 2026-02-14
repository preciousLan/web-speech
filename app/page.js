'use client';
import { LoaderCircle, Mic, MicOff } from 'lucide-react';
import { useState } from 'react';
import { getAIResponse } from './actions';

export default function Home() {
	const [listening, setListening] = useState(false);
	const [transcript, setTranscript] = useState('');
	const [aiText, setAIText] = useState('');
	const [speaking, setSpeaking] = useState(false);

	const startListening = () => {
		const SpeechRecognition =
			window.SpeechRecognition || window.webkitSpeechRecognition;

		if (!SpeechRecognition) {
			alert('Speech Recognition not supported in this browser.');
			return;
		}

		const recognition = new SpeechRecognition();
		recognition.lang = 'en-US';

		recognition.onstart = () => {
			setListening(true);
		};

		recognition.onresult = async (event) => {
			const text = event.results[0][0].transcript;
			setTranscript(text);

			// server call
			const aiResponse = await getAIResponse(text);

			setSpeaking(true);
			speak(aiResponse);
			setAIText(aiResponse);
		};

		recognition.onend = () => {
			setListening(false);
		};

		recognition.start();
	};

	const stopSpeaking = () => {
		window.speechSynthesis.cancel();
		setSpeaking(false);
	};

	const speak = (text) => {
		const utterance = new SpeechSynthesisUtterance(text);

		// Track when speech starts and ends
		setSpeaking(true);
		utterance.onend = () => setSpeaking(false);

		window.speechSynthesis.speak(utterance);
	};
	return (
		<div className='flex items-center justify-center bg-gray-100 h-screen'>
			<div className='w-full bg-linear-to-b from-red-200 shadow-2xl via-red-100 to-red-200 max-w-125 mt-5 h-fit py-20 flex flex-col gap-3 items-center justify-center rounded-3xl'>
				<button
					onClick={() => {
						startListening();
						setTranscript('');
						setAIText('');
					}}
					className='hover:scale-95 rounded-full p-3 border-6 border-dotted active:scale-95 active:bg-amber-400 active:border-white'>
					<Mic size={150} className='text-gray-700' />
				</button>
				{listening ? (
					<div className='flex gap-2 '>
						<p> Listening... </p>
						<LoaderCircle className='animate-spin' />
					</div>
				) : (
					<p className='font-bold mt-4 text-grey-100'>Click to Start Talking</p>
				)}
				{transcript && <p>You said: {transcript}</p>}
				{speaking && (
					<button
						className='mt-10 shadow-2xl p-3 px-7 bg-linear-to-tr from-yellow-200 via-yellow-100 to-yellow-200 rounded-full active:scale-95 hover:border-0 hover:scale-95 flex gap-3'
						onClick={stopSpeaking}>
						<p className='font-bold'>Stop speaking</p>
						<MicOff />
					</button>
				)}
				{aiText && (
					<p className=' mx-15 mt-10 font-bold text-gray-700 text-sm'>
						{aiText}..
					</p>
				)}
			</div>
		</div>
	);
}
