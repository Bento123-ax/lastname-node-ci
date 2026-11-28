output "instance_ip" {
  description = "Public IPv4 address of the EC2 instance"
  value       = aws_instance.node_app.public_ip
}

output "instance_id" {
  value = aws_instance.node_app.id
}
