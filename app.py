import os 
import time 
import threading 
import atexit
from flask import Flask, request, jsonify, render_template, redirect, url_for, session, flash
from dotenv import load_dotenv

load_dotenv()

from services.bot_manager import BotManager
from services.script_runner import ScriptRunner
from services.kafka_service import kafkaService
from config import Config

app = Flask(__name__)
app.config.from_object(Config)

bot_manager = BotManager()
script_runner = ScriptRunner()
kafka_service = kafkaService()


def init_background_services():
    try: 
        print("Initializing background services...")
        if Config.KAFKA_ENABLED:
            Kafkaservice.initialize()

        bot_manager.start_background_monitoring()

        print("Background services initialized successfully")
    except Exception as e:
        print(f"Error initializing background services: {e}")
        sys.exit(1)



@app.route('/')
def landing():
    return render_template('landing.html')

@app.route('/choose')
def choose():
    return render_template('choose.html')

    