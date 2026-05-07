variable "aws_region" {
  description = "AWS region for infrastructure deployment"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Base project name"
  type        = string
  default     = "image-processor-wpolo"
}