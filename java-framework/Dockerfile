
# Java test runner image
FROM maven:3.8.7-jdk-11-slim
WORKDIR /workspace
COPY . /workspace
# (Optional) install chrome/chromedriver for headless local runs when not using a Grid
# RUN apt-get update && apt-get install -y wget gnupg unzip && \
#     wget -q -O - https://dl.google.com/linux/linux_signing_key.pub | apt-key add - && \
#     echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" > /etc/apt/sources.list.d/google-chrome.list && \
#     apt-get update && apt-get install -y google-chrome-stable
CMD ["mvn", "test", "-q"]
