# Build stage
FROM maven:3.9-eclipse-temurin-21-alpine AS build
WORKDIR /app
COPY pom.xml .
COPY checkstyle.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Development stage (for hot reload)
FROM maven:3.9-eclipse-temurin-21-alpine AS dev
WORKDIR /app
COPY --from=build /root/.m2 /root/.m2
ENTRYPOINT ["mvn", "spring-boot:run"]

# Run stage
FROM eclipse-temurin:21-jre-alpine AS prod
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
