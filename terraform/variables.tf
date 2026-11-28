variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "ami_id" {
  description = "Valid EC2 AMI ID for the selected region"
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.micro"
}

variable "key_name" {
  description = "Name of an existing AWS EC2 key pair (not a .pem path)"
  type        = string
}

variable "ssh_cidr" {
  description = "Your public IPv4 address in CIDR notation, e.g. 203.0.113.10/32"
  type        = string
}
