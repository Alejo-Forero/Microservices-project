FROM amazoncorretto:17-alpine-jdk AS builder
WORKDIR /app
COPY . .
RUN apk add --no-cache maven && \
    mvn package -Dmaven.test.skip=true
FROM amazoncorretto:17-alpine-jdk
RUN apk add --no-cache curl
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8761
CMD ["java", "-jar", "app.jar"]