---
title: "Configurar Conda en Linux con Bash y Zsh"
description: "Instalación de Conda y ajustes del prompt en Zsh para trabajar con entornos limpios en Linux."
date: "2024-10-25"
readTime: "7 min read"
image: "/assets/images/posts/post3.jpg"
---

# Configurar Conda en Linux con Bash y Zsh

Conda suele ser una de las primeras herramientas que instalo cuando necesito preparar entornos para bioinformática, docencia o análisis reproducible. El problema real no suele ser la instalación, sino dejar el prompt limpio cuando trabajamos con `zsh` y temas personalizados.

## Instalación básica

Si ya descargaste el instalador, el flujo mínimo puede verse así:

```bash
sudo chmod 777 Anaconda3-2022.05-Linux-x86_64.sh
./Anaconda3-2022.05-Linux-x86_64.sh
```

Después de la instalación, lo normal es inicializar Conda y revisar si el shell quedó configurado correctamente.

## Ajustar el prompt en Zsh

Cuando usamos `oh-my-zsh`, a veces el entorno activo no aparece bien o rompe el prompt del tema. Una forma simple de resolverlo es crear una función pequeña para mostrar el entorno actual.

```zsh
function conda_info {
  if [[ -n "$CONDA_DEFAULT_ENV" ]]; then
    echo "%{$fg[green]%}‹${CONDA_DEFAULT_ENV}›%{$reset_color%}"
  fi
}

local conda='$(conda_info)'
PROMPT="... ${conda} ... "
```

La ventaja de esta solución es que no fuerza un prompt nuevo completo: solo inyecta el nombre del entorno activo donde tú decidas.

## Bloque de inicialización de Conda

Si `conda init zsh` no termina dejando el shell como quieres, conviene revisar el bloque gestionado por Conda:

```zsh
# >>> conda initialize >>>
# !! Contents within this block are managed by 'conda init' !!
__conda_setup="$('/home/username/anaconda3/bin/conda' 'shell.zsh' 'hook' 2> /dev/null)"
if [ $? -eq 0 ]; then
    eval "$__conda_setup"
else
    if [ -f "/home/username/anaconda3/etc/profile.d/conda.sh" ]; then
        . "/home/username/anaconda3/etc/profile.d/conda.sh"
    else
        export PATH="/home/username/anaconda3/bin:$PATH"
    fi
fi
unset __conda_setup
# <<< conda initialize <<<
```

Ese fragmento es clave porque define cómo se engancha Conda al shell. Si está incompleto o roto, el entorno no se activa de forma estable.

## Un ejemplo de tema con Conda integrado

Cuando quiero dejar el prompt más expresivo, prefiero integrarlo directamente al tema:

```zsh
function conda_info {
  if [[ -n "$CONDA_DEFAULT_ENV" ]]; then
    echo "%{$fg[green]%} ‹${CONDA_DEFAULT_ENV}›%{$reset_color%}"
  fi
}

local conda='$(conda_info)'
local git_info='$(git_prompt_info)'

PROMPT="╭─%n at %m in %c${git_info}${conda}
╰─λ "
```

Esto funciona bien cuando quieres ver a la vez directorio, rama y entorno activo sin llenar demasiado la terminal.

## Si el prompt sigue viéndose mal

A veces lo más práctico es quitar el prefijo automático de Conda y reactivar el entorno:

```bash
conda config --set env_prompt ''
conda deactivate
conda activate base
```

Ese ajuste suele ser suficiente cuando el problema no está en Conda, sino en cómo el tema interpreta el nombre del entorno.

## Cierre

Para mí, el valor de este tipo de configuración está en que reduce fricción diaria. Si el entorno se activa bien y el prompt se entiende rápido, trabajar con varios proyectos y dependencias deja de ser una molestia y se vuelve parte natural del flujo de trabajo.
