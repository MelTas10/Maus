#!/usr/bin/env python3
"""
Простой веб-сервер для тестирования сайта 𝗦𝗖𝗥𝗜𝗣𝗧𝗠𝗔𝗨𝗦𝗥𝗕
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Добавляем CORS заголовки
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_GET(self):
        # Если запрашивается корневая директория, показываем index.html
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()

def start_server(port=8000):
    """Запускает веб-сервер"""
    # Переходим в директорию с сайтом
    website_dir = Path(__file__).parent
    os.chdir(website_dir)
    
    # Создаем сервер
    with socketserver.TCPServer(("", port), CustomHTTPRequestHandler) as httpd:
        print(f"🚀 Веб-сервер запущен!")
        print(f"📱 Локальный адрес: http://localhost:{port}")
        print(f"🌐 Сетевой адрес: http://0.0.0.0:{port}")
        print(f"📁 Директория: {website_dir}")
        print(f"⏹️  Для остановки нажмите Ctrl+C")
        print("-" * 50)
        
        # Автоматически открываем браузер
        try:
            webbrowser.open(f'http://localhost:{port}')
            print("🌐 Браузер открыт автоматически")
        except Exception as e:
            print(f"⚠️ Не удалось открыть браузер: {e}")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Сервер остановлен")
            httpd.shutdown()

if __name__ == "__main__":
    import sys
    
    # Проверяем аргументы командной строки
    port = 8000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print("❌ Неверный номер порта. Используется порт 8000.")
    
    start_server(port)
