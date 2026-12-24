# Image for running the site on AWS Lambda. The Lambda Web Adapter passes
# each request to the normal Next.js server. The app is built before this
# (see package-image.sh), so the image only copies the result.

FROM public.ecr.aws/docker/library/node:24-slim
COPY --from=public.ecr.aws/awsguru/aws-lambda-adapter:1.0.0 /lambda-adapter /opt/extensions/lambda-adapter

WORKDIR /app
COPY app ./
COPY run.sh /run.sh

ENV NODE_ENV=production \
    PORT=8080 \
    HOSTNAME=0.0.0.0 \
    AWS_LWA_PORT=8080 \
    AWS_LWA_READINESS_CHECK_PATH=/robots.txt

CMD ["sh", "/run.sh"]
