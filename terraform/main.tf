terraform {
  required_version = ">= 1.0.0"
}

# Симулируем провайдер локального окружения для демонстрации архитектуры нод
resource "null_resource" "swarm_k8s_manager" {
  provisioner "local-exec" {
    command = "echo 'SRE Project: Provisioning Master Manager Node Host...'"
  }
}

resource "null_resource" "swarm_k8s_workers" {
  count = 2
  provisioner "local-exec" {
    command = "echo 'SRE Project: Provisioning Virtual Worker Node ${count.index + 1} for horizontal scaling...'"
  }
}