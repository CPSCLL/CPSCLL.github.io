// 打开模态弹窗
function openModal() {
    document.getElementById('login-modal').style.display = 'flex'; // 使用flex居中显示
}

// 关闭模态弹窗
function closeModal() {
    document.getElementById('login-modal').style.display = 'none';
}

// 修改checkLogin函数以使用模态弹窗
function checkLogin() {
    if (sessionStorage.getItem('loggedIn') === 'true') {
        document.getElementById('protected-content').style.display = 'block';
        closeModal(); // 登录成功后关闭模态弹窗
    } else {
        openModal();
    }
}

// 登录函数
function login() {
    const users = {
        'lfy': 'bjut666',
        'cxq': 'bjut666',
        'ljn': 'bjut666',
        'djz': 'bjut666',
        'djr': 'bjut666',
        'nmh': 'bjut666',
        'ljy': 'bjut666',
        'mrc': 'bjut666',
        'hjn': 'bjut666',
        'ljh': 'bjut666',
        'lm': 'bjut666',
        'dqh': 'bjut666',
        'czc': 'bjut666',
        'bgy': 'bjut666',
        'wyx': 'bjut666',
        'dc': 'bjut666',
        'zh': 'bjut666',
        'zkb': 'bjut666',
        'lrz': 'bjut666'
        // 添加更多用户
    };

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // 检查用户名和密码
    if (users[username] && users[username] === password) {
        sessionStorage.setItem('loggedIn', 'true');
        document.getElementById('protected-content').style.display = 'block';
        closeModal(); // 登录成功后关闭模态弹窗
    } else {
        alert('Invalid username or password. Please try again.');
    }
}

async function downloadAllPapers1() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JiarongDu_20240905"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P1_JiarongDu_20240905/1-A multi-action deep reinforcement learning framework for flexible Job-shop scheduling problem.pdf',
        './journal_club_papers/P1_JiarongDu_20240905/2-A_Deep_Reinforcement_Learning_Framework_Based_on_an_Attention_Mechanism_and_Disjunctive_Graph_Embedding_for_the_Job-Shop_Scheduling_Problem.pdf',
        './journal_club_papers/P1_JiarongDu_20240905/3-Dynamic scheduling for flexible job shop with insufficient transportation resources via graph neural network and deep reinforcement learning.pdf',
        './journal_club_papers/P1_JiarongDu_20240905/4-Dynamic_Job-Shop_Scheduling_via_Graph_Attention_Networks_and_Deep_Reinforcement_Learning.pdf',
        './journal_club_papers/P1_JiarongDu_20240905/5-Large-Scale_Dynamic_Scheduling_for_Flexible_Job-Shop_With_Random_Arrivals_of_New_Jobs_by_Hierarchical_Reinforcement_Learning.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JiarongDu_20240905.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers2() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JunnuoLin_20240920"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P2_JunnuoLin_20240920/1_Federated_Learning_Over_Coupled_Graphs.pdf',
        './journal_club_papers/P2_JunnuoLin_20240920/2_Cluster-driven Graph Federated Learning over Multiple Domains.pdf',
        './journal_club_papers/P2_JunnuoLin_20240920/3_Federated Learning on Non-IID Graphs via Structural Knowledge Sharing.pdf',
        './journal_club_papers/P2_JunnuoLin_20240920/4_FedGraph Federated Graph Learning With Intelligent Sampling.pdf',
        './journal_club_papers/P2_JunnuoLin_20240920/5_FedGL Federated graph learning framework with global self-supervision.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JunnuoLin_20240920.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers3() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_XuqiangChen_20241004"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P3_XuqiangChen_20241004/1_Federated Optimization in Heterogeneous Networks.pdf',
        './journal_club_papers/P3_XuqiangChen_20241004/2_FedBN Federated Learning on Non-IID Features via.pdf',
        './journal_club_papers/P3_XuqiangChen_20241004/3_Model-Contrastive Federated Learning.pdf',
        './journal_club_papers/P3_XuqiangChen_20241004/4_FedFM Anchor-Based Feature Matching for Data Hete.pdf',
        './journal_club_papers/P3_XuqiangChen_20241004/5_Federated Feature Augmentation and Alignment.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_XuqiangChen_20241004.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers4() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JunzhuDuan_20241017"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P4_JunzhuDuan_20241017/1_AutoDIAL_Automatic_Domain_Alignment_Layers.pdf',
        './journal_club_papers/P4_JunzhuDuan_20241017/2_Motiian_Unified_Deep_Supervised_ICCV_2017_paper.pdf',
        './journal_club_papers/P4_JunzhuDuan_20241017/3_Saito_Strong-Weak_Distribution_Alignment_for_Adaptive_Object_Detection_CVPR_2019_paper.pdf',
        './journal_club_papers/P4_JunzhuDuan_20241017/4_Zhu_Adapting_Object_Detectors_via_Selective_Cross-Domain_Alignment_CVPR_2019_paper.pdf',
        './journal_club_papers/P4_JunzhuDuan_20241017/5_Pixel_and_feature_level_based_domain_adaptation_for_object_detection.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JunzhuDuan_20241017.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers5() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_MohanNiu_20241031"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P5_MohanNiu_20241031/1_PMIC_Improving_Multi-Agent_Reinforcement_Learning_with_Progressive_Mutual_Information_Collaboration.pdf',
        './journal_club_papers/P5_MohanNiu_20241031/2_Effective_and_Stable_Role-Based_Multi-Agent_Collaboration_by_Structural_Information_Principles.pdf',
        './journal_club_papers/P5_MohanNiu_20241031/3_Maximum_Entropy_Heterogeneous-Agent_Reinforcement_Learning.pdf',
        './journal_club_papers/P5_MohanNiu_20241031/4_Attention-Guided_Contrastive_Role_Representations_for_Multi-Agent_Reinforcement_Learning.pdf',
        './journal_club_papers/P5_MohanNiu_20241031/5_STAR_Spatio-Temporal_State_Compression_for_Multi-Agent_Tasks.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_MohanNiu_20241031.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers6() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JinyiLiu_20241114"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P6_JinyiLiu_20241114/1_maven-multi-agent-variational-exploration.pdf',
        './journal_club_papers/P6_JinyiLiu_20241114/2_Influence-based multi-agent Exploration.pdf',
        './journal_club_papers/P6_JinyiLiu_20241114/3_Settling Decentralized Multi-Agent Coordinated Exploration by Novelty Sharing.pdf',
        './journal_club_papers/P6_JinyiLiu_20241114/4_Population-Based Diverse Exploration for Sparse-Reward Multi-Agent Tasks.pdf',
        './journal_club_papers/P6_JinyiLiu_20241114/5_Episodic Multi-agent Reinforcement Learning with Curiosity-driven Exploration.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinyiLiu_20241114.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers7() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_RuichongMa_20241128"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P7_RuichongMa_20241128/1-Deep reinforcement learning for dynamic flexible job shop scheduling problem considering variable processing times.pdf',
        './journal_club_papers/P7_RuichongMa_20241128/2-Dynamic scheduling for flexible job shop using a deep reinforcement learning approach.pdf',
        './journal_club_papers/P7_RuichongMa_20241128/3-Dynamic multi-objective scheduling for flexible job shop by deep reinforcement learning.pdf',
        './journal_club_papers/P7_RuichongMa_20241128/4-An adaptive multi-objective multi-task scheduling method by hierarchical deep reinforcement learning.pdf',
        './journal_club_papers/P7_RuichongMa_20241128/5-Real-Time Scheduling for Dynamic Partial-No-Wait Multi objective Flexible Job Shop by Deep Reinforcement Learning.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_RuichongMa_20241128.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers8() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JunnanHe_20241213"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P8_JunnanHe_20241213/1.Deep Multi-view Information Bottleneck.pdf',
        './journal_club_papers/P8_JunnanHe_20241213/2.Cross-View Representation Learning for Multi-View Logo Classification with Information Bottleneck.pdf',
        './journal_club_papers/P8_JunnanHe_20241213/3.Learning Robust Representations via Multi-View Information Bottleneck.pdf',
        './journal_club_papers/P8_JunnanHe_20241213/4.Multi-View Information-Bottleneck Representation Learning.pdf',
        './journal_club_papers/P8_JunnanHe_20241213/5.Multi-View Information Bottleneck Without Variational Approximation.pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JunnanHe_20241213.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers9() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JinghaoLiu_20241225"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P9_JinghaoLiu_20241226/1.Optimal_Kalman_Consensus_Filter_for_Weighted_Directed_Graphs.pdf',
        './journal_club_papers/P9_JinghaoLiu_20241226/2.Optimal_Kalman_Filter_With_Information-Weighted_Consensus.pdf',
        './journal_club_papers/P9_JinghaoLiu_20241226/3.An_LMI-Based_Robust_Nonlinear_Adaptive_Observer_for_Disturbed_Regression_Models.pdf',
        './journal_club_papers/P9_JinghaoLiu_20241226/4.A_New_Approach_to_Linear_Nonlinear_Distributed_Fusion_Estimation_Problem.pdf',
        './journal_club_papers/P9_JinghaoLiu_20241226/5.Dynamical robust filtering for nonlinear.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinghaoLiu_20241225.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers10() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_ZhichengChen_20250109"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P10_ZhichengChen_20250109/1-Tailored Federated Learning With Adaptive Central Acceleration on Diversified Global Models.pdf',
        './journal_club_papers/P10_ZhichengChen_20250109/2-FedVeca Federated Vectorized Averaging on Non-IID Data With Adaptive Bi-Directional Global Objectiv.pdf',
        './journal_club_papers/P10_ZhichengChen_20250109/3-Reschedule Gradients Temporal Non-IID Resilient Federated Learning.pdf',
        './journal_club_papers/P10_ZhichengChen_20250109/4-Towards Efficient and Stable K-Asynchronous Federated Learning With Unbounded Stale Gradients on Non.pdf',
        './journal_club_papers/P10_ZhichengChen_20250109/5-Communication-Efficient Federated Learning with Accelerated Client Gradient.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ZhichengChen_20250109.zip"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers11() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_QingheDong_20250120"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P11_QingheDong_20250120/1_Distributed_and_Collective_Deep_Reinforcement_Learning_for_Computation_Offloading_A_Practical_Perspective.pdf',
        './journal_club_papers/P11_QingheDong_20250120/2_Joint_Computation_Offloading_and_Resource_Allocation_in_Multi-Edge_Smart_Communities_With_Personalized_Federated_Deep_Reinforcement_Learning.pdf',
        './journal_club_papers/P11_QingheDong_20250120/3_Distributed_Resource_Scheduling_for_Large-Scale_MEC_Systems_A_Multiagent_Ensemble_Deep_Reinforcement_Learning_With_Imitation_Acceleration.pdf',
        './journal_club_papers/P11_QingheDong_20250120/4_Dynamic_Scheduling_for_Stochastic_Edge-Cloud_Computing_Environments_Using_A3C_Learning_and_Residual_Recurrent_Neural_Networks.pdf',
        './journal_club_papers/P11_QingheDong_20250120/5_A_Distributed_Deep_Reinforcement_Learning_Technique_for_Application_Placement_in_Edge_and_Fog_Computing_Environments.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_QingheDong_20250120"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers12() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_ManLi_20250213"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P12_ManLi_20250213/1-A_PINN-Based_Friction-Inclusive_Dynamics_Modeling_Method_for_Industrial_Robots.pdf',
        './journal_club_papers/P12_ManLi_20250213/2-Physics-Informed_Neural_Networks_With_Weighted_Losses_by_Uncertainty_Evaluation_for_Accurate_and_Stable_Prediction_of_Manufacturing_Systems.pdf',
        './journal_club_papers/P12_ManLi_20250213/3-Physics-informed_learning_of_governing_equations_from_scarce_data.pdf',
        './journal_club_papers/P12_ManLi_20250213/4-Residual-Connected_Physics-Informed_Neural_Network_For_Anti-Noise_Wind_Field_Reconstruction.pdf',
        './journal_club_papers/P12_ManLi_20250213/5-Transfer_learning_based_physics-informed_neural_networks_for_solving_inverse_problems_in_engineering_structures_under_different_loading_scenarios.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ManLi_20250213"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers13() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JiarongDu_20250228"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P13_JiarongDu_20250228/1_A_Co-Evolution_Algorithm_With_Dueling_Reinforcement_Learning_Mechanism_for_the_Energy-Aware_Distributed_Heterogeneous_Flexible_Flow-Shop_Scheduling_Problem.pdf',
        './journal_club_papers/P13_JiarongDu_20250228/2_NeurIPS-2021-a-hierarchical-reinforcement-learning-based-optimization-framework-for-large-scale-dynamic-pickup-and-delivery-problems-Paper.pdf',
        './journal_club_papers/P13_JiarongDu_20250228/3_A novel priority dispatch rule generation method based on graph neuralnetwork and reinforcement learning for distributed job-shop scheduling.pdf',
        './journal_club_papers/P13_JiarongDu_20250228/4_An end-to-end deep reinforcement learning method based on graph neuralnetwork for distributed job-shop scheduling problem.pdf',
        './journal_club_papers/P13_JiarongDu_20250228/5_Distributed_Real-Time_Scheduling_in_Cloud_Manufacturing_by_Deep_Reinforcement_Learning.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JiarongDu_20250228"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers14() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_RuichongMa_20250317"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P14_RuichongMa_20250317/1_A novel collaborative agent reinforcement learning framework based on an attention mechanism and disjunctive graph embedding for flexible job shop scheduling problem.pdf',
        './journal_club_papers/P14_RuichongMa_20250317/2_Dynamic job shop scheduling based on deep reinforcement learning for multiagent manufacturing systems.pdf',
        './journal_club_papers/P14_RuichongMa_20250317/3_A_Hierarchical_Multi-Action_Deep_Reinforcement_Learning_Method_for_Dynamic_Distributed_Job-Shop_Scheduling_Problem_With_Job_Arrivals.pdf',
        './journal_club_papers/P14_RuichongMa_20250317/4_Real-Time_Scheduling_for_Flexible_Job_Shop_With_AGVs_Using_Multiagent_Reinforcement_Learning_and_Efficient_Action_Decoding.pdf',
        './journal_club_papers/P14_RuichongMa_20250317/5_A deep multi-agent reinforcement learning approach to solve dynamic job shop scheduling problem.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_RuichongMa_20250317"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers15() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JinyiLiu_20250331"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P15_JinyiLiu_20250331/1-Neighborhood_curiosity-based_exploration_in_multi-agent_reinforcement_learning.pdf',
        './journal_club_papers/P15_JinyiLiu_20250331/2-WToE_Learning_When_to_Explore_in_Multiagent_Reinforcement_Learning.pdf',
        './journal_club_papers/P15_JinyiLiu_20250331/3-QFuture_Learning_Future_Expectation_Cognition_in_Multiagent_Reinforcement_Learning.pdf',
        './journal_club_papers/P15_JinyiLiu_20250331/4-Attentive_Relational_State_Representation_in_Decentralized_Multiagent_Reinforcement_Learning.pdf',
        './journal_club_papers/P15_JinyiLiu_20250331/5-Extrinsic-and-Intrinsic_Reward-Based_Multi-Agent_Reinforcement_Learning_for_Multi-UAV_Cooperative_Target_Encirclement.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinyiLiu_20250331"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers16() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JunnanHe_20250414"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P16_JunnanHe_20250414/1_Autoformer.pdf',
        './journal_club_papers/P16_JunnanHe_20250414/2_Dlinear.pdf',
        './journal_club_papers/P16_JunnanHe_20250414/3_Informer.pdf',
        './journal_club_papers/P16_JunnanHe_20250414/4_PatchTST.pdf',
        './journal_club_papers/P16_JunnanHe_20250414/5_PETformer.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JunnanHe_20250414"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers17() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_MohanNiu_20250421"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P17_MohanNiu_20250421/1-Meta_Learning_Task_Representation_in_Multiagent_Reinforcement_Learning_From_Global_Inference_to_Local_Inference.pdf',
        './journal_club_papers/P17_MohanNiu_20250421/2-Multi-Task_Multi-Agent_Reinforcement_Learning_With_Interaction_and_Task_Representations.pdf',
        './journal_club_papers/P17_MohanNiu_20250421/3-NVIF_Neighboring_Variational_Information_Flow_for_Cooperative_Large-Scale_Multiagent_Reinforcement_Learning.pdf',
        './journal_club_papers/P17_MohanNiu_20250421/4-State-Temporal_Compression_in_Reinforcement_Learning_With_the_Reward-Restricted_Geodesic_Metric.pdf',
        './journal_club_papers/P17_MohanNiu_20250421/5-A_Robust_Mean-Field_Actor-Critic_Reinforcement_Learning_Against_Adversarial_Perturbations_on_Agent_States.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_MohanNiu_20250421"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers18() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JinghaoLiu_20250505"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P18_JinghaoLiu_20250505/1.Distributed_Partial_Quantum_Consensus_of_Qubit_Networks_With_Connected_Topologies.pdf',
        './journal_club_papers/P18_JinghaoLiu_20250505/2.Entanglement-Controlled_Quantum_Federated_Learning.pdf',
        './journal_club_papers/P18_JinghaoLiu_20250505/3.Stability_analysis_of_quantum_systems_A_Lyapunov_criterion_and_an_invariance_principle.pdf',
        './journal_club_papers/P18_JinghaoLiu_20250505/4.Towards provably efficient quantum algorithms for large-scale machine-learning models.pdf',
        './journal_club_papers/P18_JinghaoLiu_20250505/5.Learning_to_Learn_Variational_Quantum_Algorithm.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinghaoLiu_20250505"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers19() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_ZhichengChen_20250519"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P19_ZhichengChen_20250519/1-Balancing_Privacy_and_Accuracy_Using_Significant_Gradient_Protection_in_Federated_Learning.pdf',
        './journal_club_papers/P19_ZhichengChen_20250519/2-CGoFed_Constrained_Gradient_Optimization_Strategy_for_Federated_Class_Incremental_Learning.pdf',
        './journal_club_papers/P19_ZhichengChen_20250519/3-Federated_Gradient_Matching_Pursuit.pdf',
        './journal_club_papers/P19_ZhichengChen_20250519/4-Ma_Layer-Wised_Model_Aggregation_for_Personalized_Federated_Learning_CVPR_2022_paper.pdf',
        './journal_club_papers/P19_ZhichengChen_20250519/5-Towards Layer-Wise Personalized Federated Learning Adaptive Layer Disentanglement via Conflicting G.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ZhichengChen_20250519"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers20() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_QingheDong_20250602"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P20_QingheDong_20250602/1.An_Offline-Transfer-Online_Framework_for_Cloud-Edge_Collaborative_Distributed_Reinforcement_Learning.pdf',
        './journal_club_papers/P20_QingheDong_20250602/2.Cross-Domain Adaptive Transfer Reinforcement.pdf',
        './journal_club_papers/P20_QingheDong_20250602/3.Domain Adaptation In Reinforcement Learning Via Latent Unified State.pdf',
        './journal_club_papers/P20_QingheDong_20250602/4.Lateral_Transfer_Learning_for_Multiagent_Reinforcement_Learning.pdf',
        './journal_club_papers/P20_QingheDong_20250602/5.Reinforcement_Learning_With_Adaptive_Policy_Gradient_Transfer_Across_Heterogeneous_Problems.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_QingheDong_20250602"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers21() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_ManLi_20250616"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P21_ManLi_20250609/1_Denoising_Hamiltonian_Network_for_Physical_Reasoning.pdf',
        './journal_club_papers/P21_ManLi_20250609/2_General_Hamiltonian_Neural_Networks_for_Dynamic_Modeling_Handling_Sophisticated_Constraints_Automatically_and_Achieving_Coordinates_Free.pdf',
        './journal_club_papers/P21_ManLi_20250609/3_Distance-Informed_Neural_Eikonal_Solver_for_Reactive_Dynamic_User-Equilibrium_of_Macroscopic_Continuum_Traffic_Flow_Model.pdf',
        './journal_club_papers/P21_ManLi_20250609/4_Kolmogorov-Arnold_Network_for_Solving_2-D_Magnetostatic_Problems.pdf',
        './journal_club_papers/P21_ManLi_20250609/5_Deep_Statistical_Solver_for_Distribution_System_State_Estimation.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ManLi_20250616"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers22() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JiarongDu_20250924"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P22_JiarongDu_20250924/1_Co-Evolution_With_Deep_Reinforcement_Learning_for_Energy-Aware_Distributed_Heterogeneous_Flexible_Job_Shop_Scheduling.pdf',
        './journal_club_papers/P22_JiarongDu_20250924/2_HGNP A PCA-based heterogeneous graph neural network for a family distributed flexible job shop.pdf',
        './journal_club_papers/P22_JiarongDu_20250924/3_Distributed heterogeneous flexible job-shop scheduling problem considering automated guided vehicle transportation via improved deep Q network.pdf',
        './journal_club_papers/P22_JiarongDu_20250924/4_Energy-efficient_Distributed_Heterogeneous_Hybrid_Flow-shop_Scheduling_Using_Graph_Neural_Network_and_Deep_Reinforcement_Learning.pdf',
        './journal_club_papers/P22_JiarongDu_20250924/5_An_End-to-End_Framework_for_Energy-Efficient_Cascaded_Dual-Shop_Collaborative_Scheduling_With_Mating_Operations.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JiarongDu_20250924"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers23() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JunnanHe_20251008"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P23_JunnanHe_20251008/1_Remaining_Useful_Life_Prediction_Based_on_Intentional_Noise_Injection_and_Feature_Reconstruction.pdf',
        './journal_club_papers/P23_JunnanHe_20251008/2_Multibranch_and_Multiscale _CNN_for_Fault_Diagnosis_of_Wheelset_Bearings_under_Strong_Noise_and_Variable_Load_Condition.pdf',
        './journal_club_papers/P23_JunnanHe_20251008/3_Fourier_Feature_Refiner_Network_with_Soft_Thresholding_for_Machinery_Fault_Diagnosi_ under_Highly_Noisy_Conditions.pdf',
        './journal_club_papers/P23_JunnanHe_20251008/4_A_Decision_Fusion_SWT-RF_Method_for_Rolling_Bearing_Enhanced_Diagnosis_Under_Low-Quality_Data.pdf',
        './journal_club_papers/P23_JunnanHe_20251008/5_Fusion-driven_Fault_Diagnosis_Based_on_Adaptive_Tuning_Feature_Mode_Decomposition_and_Synergy_Graph_Enhanced_Transformer_for_Bearings_under_Noisy_Conditions.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JunnanHe_20251008"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers24() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JinyiLiu_20251021"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P24_JinyiLiu_20251021/1_A_Decentralized_Communication_Framework_based_on_Dual-Level Recurrence for Multi-Agent Reinforcement Learning.pdf',
        './journal_club_papers/P24_JinyiLiu_20251021/2_Fully_Decentralized_Multiagent_Communication_via_Causal_Inference.pdf',
        './journal_club_papers/P24_JinyiLiu_20251021/3_Learning_Communication_for_Cooperation_in_Dynamic_Agent-Number_Environment.pdf',
        './journal_club_papers/P24_JinyiLiu_20251021/4_Communication-Efficient_Decentralized_Multi-Agent_Reinforcement_Learning_for_Cooperative_Adaptive_Cruise_Control.pdf',
        './journal_club_papers/P24_JinyiLiu_20251021/5_NVIF_Neighboring_Variational_Information_Flow_for_Cooperative_Large-Scale_Multiagent_Reinforcement_Learning.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinyiLiu_20251021"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers25() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_RuichongMa_20251104"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P25_RuichongMa_20251104/1_Deep reinforcement learning-based energy-aware disassembly planning for end-of-life products with stimuli-activated self-disassembly.pdf',
        './journal_club_papers/P25_RuichongMa_20251104/2_Dynamic_Balancing_of_U-Shaped_Robotic_Disassembly_Lines_Using_an_Effective_Deep_Reinforcement_Learning_Approach.pdf',
        './journal_club_papers/P25_RuichongMa_20251104/3_Modelling and condition-based control of a flexible and hybrid disassembly system with manual and autonomous workstations using reinforcement learning.pdf',
        './journal_club_papers/P25_RuichongMa_20251104/4_Reinforcement learning for Hybrid Disassembly Line Balancing Problems.pdf',
        './journal_club_papers/P25_RuichongMa_20251104/5_Reinforcement_Learning-Based_Selective_Disassembly_Sequence_Planning_for_the_End-of-Life_Products_With_Structure_Uncertainty.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_RuichongMa_20251104"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers26() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_MohanNiu_20251118"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P26_MohanNiu_20251118/1_Compact_Goal_Representation_Learning_via_Information_Bottleneck_in_Goal-Conditioned_Reinforcement_Learning.pdf',
        './journal_club_papers/P26_MohanNiu_20251118/2_GlobalLocal_Decomposition_of_Contextual_Representations_in_Meta-Reinforcement_Learning.pdf',
        './journal_club_papers/P26_MohanNiu_20251118/3_Multiagent_Reinforcement_Learning_With_Graphical_Mutual_Information_Maximization.pdf',
        './journal_club_papers/P26_MohanNiu_20251118/4_Long-Term_Feature_Extraction_via_Frequency_Prediction_for_Efficient_Reinforcement_Learning.pdf',
        './journal_club_papers/P26_MohanNiu_20251118/5_Neighboring_State-Aware_Policy_for_Deep_Reinforcement_Learning.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_MohanNiu_20251118"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers27() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JinghaoLiu_20251202"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P27_JinghaoLiu_20251202/1.Quantum_Robust_Optimal_Control_for_Linear_Complex_Quantum_Systems_With_Uncertainties.pdf',
        './journal_club_papers/P27_JinghaoLiu_20251202/2.Coherent robust H∞ control of linear quantum systems with uncertainties in the Hamiltonian and coupling operators.pdf',
        './journal_club_papers/P27_JinghaoLiu_20251202/3.Coherent_Hinfty_Control_for_Linear_Quantum_Systems_With_Uncertainties_in_the_Interaction_Hamiltonian.pdf',
        './journal_club_papers/P27_JinghaoLiu_20251202/4.Robust and optimal control of open quantum systems.pdf',
        './journal_club_papers/P27_JinghaoLiu_20251202/5.Robust_Control_Performance_for_Open_Quantum_Systems.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinghaoLiu_20251202"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers28() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_QingheDong_20251216"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P28_QingheDong_20251216/1.Dynamic scheduling in flexible and hybrid disassembly systems with manual and automated workstations using reward-shaping enhanced reinforcement learning.pdf',
        './journal_club_papers/P28_QingheDong_20251216/2.Deep reinforcement learning-based approach for dynamic disassembly scheduling of end-of-life products with stimuli-activated self-disassembly.pdf',
        './journal_club_papers/P28_QingheDong_20251216/3.Multi-objective reinforcement learning for dynamic balancing of two-sided human–robot collaborative disassembly lines.pdf',
        './journal_club_papers/P28_QingheDong_20251216/4.Dynamic_Disassembly_Planning_of_End-of-Life_Products_for_HumanRobot_Collaboration_Enabled_by_Multi-Agent_Deep_Reinforcement_Learning.pdf',
        './journal_club_papers/P28_QingheDong_20251216/5.Partially observable deep reinforcement learning for multi-agent strategy optimization of human-robot collaborative disassembly.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_QingheDong_20251216"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers29() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_ManLi_20251230"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P29_ManLi_20251230/1-Time_Space_Separation-Based_Physics-Informed_Machine_Learning_for_Spatiotemporal_Modeling_of_Distributed_Parameter_Systems.pdf',
        './journal_club_papers/P29_ManLi_20251230/2-Physics-Informed_Adaptive-Weight_NBeatsx_for_Short-Term_Wind_Power_Forecasting.pdf',
        './journal_club_papers/P29_ManLi_20251230/3-Robust_Power_System_State_Estimation_Using_Physics-Informed_Neural_Networks.pdf',
        './journal_club_papers/P29_ManLi_20251230/4-Physics-Informed_Evidential_Network_A_General_Framework_for_Uncertainty_Evaluation_in_Nonlinear_Dynamic_Measurement_Systems.pdf',
        './journal_club_papers/P29_ManLi_20251230/5-Physics-Informed_Passive_Motion_Paradigm_for_Parallel_Robots_A_High-Precision_Motor-Primitives_Framework.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ManLi_20251230"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers30() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_ZhichengChen_20260113"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P30_ZhichengChen_20260113/1.Beyond Local Sharpness Communication-Efficient Global Sharpness-aware Minimization for Federated Learning.pdf',
        './journal_club_papers/P30_ZhichengChen_20260113/2.Rethinking the Flat Minima Searching in Federated Learning.pdf',
        './journal_club_papers/P30_ZhichengChen_20260113/3.SADDLe Sharpness-Aware Decentralized Deep Learning with Heterogeneous data.pdf',
        './journal_club_papers/P30_ZhichengChen_20260113/4.Escaping Saddle Points in Heterogeneous Federated Learning via Distributed SGD with Communication Compression.pdf',
        './journal_club_papers/P30_ZhichengChen_20260113/5.Enabling Privacy-Preserving Edge AI Federated Learning Enhanced with Forward-Forward Algorithm.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ZhichengChen_20260113"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers31() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_YixiWei_20260311"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P31_YixiWei_20260311/1_PriSTI_A_Conditional_Diffusion_Framework_for_Spatiotemporal_Imputation.pdf',
        './journal_club_papers/P31_YixiWei_20260311/2_Conditional_Diffusion_Model_with_Nonlinear_Data_Transformation_for_Time_Series_Forecasting.pdf',
        './journal_club_papers/P31_YixiWei_20260311/3_Lscd_Lomb-scargle_conditioned_diffusion_for_time_series_imputation.pdf',
        './journal_club_papers/P31_YixiWei_20260311/4_Conditional_Time_Series_Diffusion_Model_for_High-Speed_Train_Multi-Sensor_Signals_Imputation.pdf',
        './journal_club_papers/P31_YixiWei_20260311/5_CosmDiff_Integrating_Multitemporal_Optical-SAR_Data_With_Conditional_Diffusion_Models_for_Optical_Satellite_Time_Series_Reconstruction.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_YixiWei_20260311"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers32() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_CeDuan_20260325"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P32_CeDuan_20260325/1-FlowTurbo Accelerating Flow-based Image Generation Models via Multi-stage Refinement.pdf',
        './journal_club_papers/P32_CeDuan_20260325/2-MotionFlow Efficient Motion Generation with Latent Flow Matching.pdf',
        './journal_club_papers/P32_CeDuan_20260325/3-Efficient Video Prediction via Sparsely Conditioned Flow Matching.pdf',
        './journal_club_papers/P32_CeDuan_20260325/4-Semantic-Guided Flow Matching for Fast and Accurate Remote Sensing Image Super-Resolution.pdf',
        './journal_club_papers/P32_CeDuan_20260325/5-Fast and Robust Visuomotor Riemannian Flow Matching Policy.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_CeDuan_20260325"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers33() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_GuoyangBian_20260422"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P33_GuoyangBian_20250422/1_Deep Q-network for real-time disassembly line rebalancing of end-of-life products in dynamic recycling conditions.pdf',
        './journal_club_papers/P33_GuoyangBian_20250422/2_Dynamic_Balancing_of_U-Shaped_Robotic_Disassembly_Lines_Using_an_Effective_Deep_Reinforcement_Learning_Approach.pdf',
        './journal_club_papers/P33_GuoyangBian_20250422/3_Reinforcement Learning for Hybrid Disassembly Line Balancing Problems.pdf',
        './journal_club_papers/P33_GuoyangBian_20250422/4_Multi-objective reinforcement learning for dynamic balancing of two-sided human鈥搑obot collaborative disassembly lines.pdf',
        './journal_club_papers/P33_GuoyangBian_20250422/5_Dynamic scheduling in flexible and hybrid disassembly systems with.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_GuoyangBian_20260422"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers34() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JiarongDu_20260506"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P34_JiarongDu_20260505/1_Meta-relation-based heterogeneous graph neural network with deep reinforcement learning for flexible job shop scheduling.pdf',
        './journal_club_papers/P34_JiarongDu_20260505/2_A heterogeneous graph attention-enhanced deep reinforcement learning framework for flexible job shop scheduling problem with variable sublots.pdf',
        './journal_club_papers/P34_JiarongDu_20260505/3_Hybrid artificial bee colony algorithm with Q-learning for distributed heterogeneous flexible job shop scheduling problem considering machine preventive maintenance.pdf',
        './journal_club_papers/P34_JiarongDu_20260505/4_Distributed_Flexible_Job_Shop_Scheduling_With_Heterogeneous_Transportation_Resources_Constraints_via_Deep_Reinforcement_Learning_and_Graph_Neural_Network.pdf',
        './journal_club_papers/P34_JiarongDu_20260505/5_A_Spatiotemporal_Graph_Neural_Network_Based_Deep_Reinforcement_Learning_Method_for_Online_Distributed_Job-Shop_Scheduling_Problem.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JiarongDu_20260506"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers35() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JunnanHe_20260520"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P35_JunnanHe_20260520/A health indicator enabling both first predicting time detection and remaining useful life prediction Application to rotating machinery.pdf',
        './journal_club_papers/P35_JunnanHe_20260520/MCA-DTCN A novel dual-task temporal convolutional network with multi-channel attention for first prediction time detection and remaining useful life prediction.pdf',
        './journal_club_papers/P35_JunnanHe_20260520/Multi-scale time series analysis using TT-ConvLSTM technique for bearing remaining useful life prediction.pdf',
        './journal_club_papers/P35_JunnanHe_20260520/Rolling bearing degradation stage division and RUL prediction based on recursive exponential slow feature analysis and Bi-LSTM model.pdf',
        './journal_club_papers/P35_JunnanHe_20260520/TFG-Mamba Temporal-frequency domain fusion via gating Mamba for computationally efficient bearing RUL prediction.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JunnanHe_20260520"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers36() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_MohanNiu_20260603"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P36_MohanNiu_20260603/1_Robust_Reward-Free_ActorCritic_for_Cooperative_Multiagent_Reinforcement_Learning.pdf',
        './journal_club_papers/P36_MohanNiu_20260603/2_A_Local_Information_Aggregation-Based_Multiagent_Reinforcement_Learning_for_Robot_Swarm_Dynamic_Task_Allocation.pdf',
        './journal_club_papers/P36_MohanNiu_20260603/3_Effective_Multi-Agent_Deep_Reinforcement_Learning_Control_With_Relative_Entropy_Regularization.pdf',
        './journal_club_papers/P36_MohanNiu_20260603/4_Attention_With_System_Entropy_for_Optimizing_Credit_Assignment_in_Cooperative_Multi-Agent_Reinforcement_Learning.pdf',
        './journal_club_papers/P36_MohanNiu_20260603/5_Toward_Fault_Tolerance_in_Multi-Agent_Reinforcement_Learning.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_MohanNiu_20260603"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers37() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_JinghaoLiu_20260610"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P37_JinghaoLiu_20260610/1. Spectral methods crucial for machine learning, natural for quantum computers.pdf',
        './journal_club_papers/P37_JinghaoLiu_20260610/2. A_CDGFN-Based_Quantum_Multisource_Information_Fusion_With_Its_Application_in_Time_Series_Classification.pdf',
        './journal_club_papers/P37_JinghaoLiu_20260610/3. Time series quantum classifiers with amplitude embedding.pdf',
        './journal_club_papers/P37_JinghaoLiu_20260610/4. Quantum-enhanced dual-layer  graph attention network for time series forecasting.pdf',
        './journal_club_papers/P37_JinghaoLiu_20260610/5. PQ-Net Periodic Quantum Networks for Multivariate Time Series Forecasting.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinghaoLiu_20260610"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers38() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_ManLi_20260624"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P38_ManLI_20260624/1_An interpretable neural network-based to dynamic parameter identification for collaborative robots.pdf',
        './journal_club_papers/P38_ManLI_20260624/2_Modeling_and_Compensation_of_Backlash-Induced_Dynamics_Error_in_Industrial_Robots_With_a_PINN-Based_Approach.pdf',
        './journal_club_papers/P38_ManLI_20260624/3_Improved deep Lagragian network-enabled momentum observer for collision detection during human-robot collaboration.pdf',
        './journal_club_papers/P38_ManLI_20260624/4_Learning_Accurate_Robot_Dynamics_From_Position-Only_Data_With_Discrete_Lagrangian_Neural_Networks.pdf',
        './journal_club_papers/P38_ManLI_20260624/5_A_Physics-Informed_Data-Driven_Friction_Prediction_Method_for_Crystal_Growth_Equipment.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ManLi_20260624"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers40() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_QingheDong_20260715"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P40_QingheDong_20260715/1.Deep Q-network for real-time disassembly line rebalancing of end-of-life products in dynamic recycling conditions.pdf',
        './journal_club_papers/P40_QingheDong_20260715/2.Human-robot collaborative disassembly task planning for retired power battery based on Stackelberg game and multi-agent deep reinforcement learning.pdf',
        './journal_club_papers/P40_QingheDong_20260715/3.Improved_SAC_Algorithm_for_Solving_the_Interactive_Hybrid_Disassembly_Line_Balancing_Problem_Considering_Multiskilled_Workers.pdf',
        './journal_club_papers/P40_QingheDong_20260715/4.Reinforcement learning for disassembly sequence planning optimization.pdf',
        './journal_club_papers/P40_QingheDong_20260715/5.Reinforcement Learning for Disassembly Task Control.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_QingheDong_20260715"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers41() {
    const zip = new JSZip();
    const folder = zip.folder("Papers_MohanNiu_20260909"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P40_QingheDong_20260715/1.Deep Q-network for real-time disassembly line rebalancing of end-of-life products in dynamic recycling conditions.pdf',
        './journal_club_papers/P40_QingheDong_20260715/2.Human-robot collaborative disassembly task planning for retired power battery based on Stackelberg game and multi-agent deep reinforcement learning.pdf',
        './journal_club_papers/P40_QingheDong_20260715/3.Improved_SAC_Algorithm_for_Solving_the_Interactive_Hybrid_Disassembly_Line_Balancing_Problem_Considering_Multiskilled_Workers.pdf',
        './journal_club_papers/P40_QingheDong_20260715/4.Reinforcement learning for disassembly sequence planning optimization.pdf',
        './journal_club_papers/P40_QingheDong_20260715/5.Reinforcement Learning for Disassembly Task Control.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_MohanNiu_20260909"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers42() {
    const zip = new JSZip();
    const folder = zip.folder("P42_JunnanHe_20260922"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P42_JunnanHe_20260922/A Two-Level Multisensor Fusion Network With Incremental Learning for Insulation Defect Diagnosis in Gas-Insulated Switchgear(1).pdf',
        './journal_club_papers/P42_JunnanHe_20260922/A Unified Representation and Fusion Framework of Multi-Source Heterogeneous Data for Fault Diagnosis in Industrial Processes(1).pdf',
        './journal_club_papers/P42_JunnanHe_20260922/MGTN-DSI A Multi-Sensor Graph Transfer Network Considering Dual Structural Information for Fault Diagnosis under Varying Working Conditions(1).pdf',
        './journal_club_papers/P42_JunnanHe_20260922/SEA_Multi-Graph-Based_Higher-Order_Sensor_Alignment_for_Multivariate_Time-Series_Unsupervised_Domain_Adaptation(1).pdf',
        './journal_club_papers/P42_JunnanHe_20260922/journal_club_JunnanHe-0921-V1(1).pptx'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JunnanHe_20260922"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}

async function downloadAllPapers43() {
    const zip = new JSZip();
    const folder = zip.folder("P43_JinghaoLiu_20261006"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P43_JinghaoLiu_20261006/1.Learning_to_Learn_Variational_Quantum_Algorithm.pdf',
        './journal_club_papers/P43_JinghaoLiu_20261006/2. PQ-Net Periodic Quantum Networks for Multivariate Time Series Forecasting.pdf',
        './journal_club_papers/P43_JinghaoLiu_20261006/3. Quantum-enhanced dual-layer  graph attention network for time series forecasting.pdf',
        './journal_club_papers/P43_JinghaoLiu_20261006/4.Towards provably efficient quantum algorithms for large-scale machine-learning models.pdf',
        './journal_club_papers/P43_JinghaoLiu_20261006/5.Generalization in quantum machine learning from few training data.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JinghaoLiu_20261006"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}
async function downloadAllPapers44() {
    const zip = new JSZip();
    const folder = zip.folder("P44_JiaRongDu_20261027"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P44_JiaRongDu_20261027/1_EFJSP-IBDR Energy-efficient flexible job shop scheduling under incentive-based demand response via graph reinforcement learning with dual attention mechanism.pdf',
        './journal_club_papers/P44_JiaRongDu_20261027/2_Large language model driven adaptive deep reinforcement learning with dynamic definition refinement for flexible job shop scheduling problem (2).pdf',
        './journal_club_papers/P44_JiaRongDu_20261027/3_LLM-Assisted_Automatic_Memetic_Algorithm_for_Lot-Streaming_Hybrid_Job_Shop_Scheduling_With_Variable_Sublots.pdf',
        './journal_club_papers/P44_JiaRongDu_20261027/4_MASC Large language model-based multi-agent scheduling chain for flexible job shop scheduling problem.pdf'
        
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_JiaRongDu_20261027"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}
async function downloadAllPapers45() {
    const zip = new JSZip();
    const folder = zip.folder("P45_ZhichengChen_20261103"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P45_ZhichengChen_20261103/A Federated Large Language Model for Long-Term Time Series Forecasting.pdf',
        './journal_club_papers/P45_ZhichengChen_20261103/FedMKT Federated Mutual Knowledge Transfer for Large and Small Language Models.pdf',
        './journal_club_papers/P45_ZhichengChen_20261103/FedPFT Federated Proxy Fine-Tuning of Foundation Models.pdf',
        './journal_club_papers/P45_ZhichengChen_20261103/FedPromo_Federated_Lightweight_Proxy_Models_at_the_Edge_for_Fine-Grained_Image_Classification_With_Foundation_Models.pdf',
        './journal_club_papers/P45_ZhichengChen_20261103/FedProxy Federated Fine-Tuning of LLMs via Proxy SLMs and Heterogeneity-Aware Fusion(1).pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ZhichengChen_20261103"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}
async function downloadAllPapers46() {
    const zip = new JSZip();
    const folder = zip.folder("p46_ManLi_20261114"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/p46_ManLi_20261114/1-Modeling_and_Compensation_of_Backlash-Induced_Dynamics_Error_in_Industrial_Robots_With_a_PINN-Based_Approach.pdf',
        './journal_club_papers/p46_ManLi_20261114/2_Improved deep Lagragian network-enabled momentum observer for collision detection during human-robot collaboration.pdf',
        './journal_club_papers/p46_ManLi_20261114/3-Adaptive Physics-informed Transformer with Gaussian process residual compensation for inverse dynamics modeling in Human–Robot Collaboration.pdf',
        './journal_club_papers/p46_ManLi_20261114/5_Learning_Accurate_Robot_Dynamics_From_Position-Only_Data_With_Discrete_Lagrangian_Neural_Networks.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_ManLi_20261114"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}
async function downloadAllPapers47() {
    const zip = new JSZip();
    const folder = zip.folder("p47_QingheDong_20261201"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/p46_ManLi_20261114/1-Modeling_and_Compensation_of_Backlash-Induced_Dynamics_Error_in_Industrial_Robots_With_a_PINN-Based_Approach.pdf',
        './journal_club_papers/p46_ManLi_20261114/2_Improved deep Lagragian network-enabled momentum observer for collision detection during human-robot collaboration.pdf',
        './journal_club_papers/p46_ManLi_20261114/3-Adaptive Physics-informed Transformer with Gaussian process residual compensation for inverse dynamics modeling in Human–Robot Collaboration.pdf',
        './journal_club_papers/p46_ManLi_20261114/5_Learning_Accurate_Robot_Dynamics_From_Position-Only_Data_With_Discrete_Lagrangian_Neural_Networks.pdf'
        
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_QingheDong_20261201"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}
async function downloadAllPapers48() {
    const zip = new JSZip();
    const folder = zip.folder("P48_YixiWei_20261215"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P47_YixiWei_20261215/1.CMA：Unified Contextual Meta-Adaptation Methodology for Time-Series Denoising and Prediction.pdf',
        './journal_club_papers/P47_YixiWei_20261215/2.Cross-Domain Conditional Diffusion Models for Time Series Imputation(1).pdf',
        './journal_club_papers/P47_YixiWei_20261215/3.CUREContext-driven Diffusion with Progressive Expansion for Single Domain(1).pdf',
        './journal_club_papers/P47_YixiWei_20261215/4.Towards_Generalizable_Time_Series_Forecasting_Via_IB-Regularized_Transformer-Diffusion(1).pdf',
        './journal_club_papers/P47_YixiWei_20261215/5.Multi-source domain adaptation using diffusion denoising for bearing fault(1).pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_YixiWei_20261215"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}
async function downloadAllPapers49() {
    const zip = new JSZip();
    const folder = zip.folder("P49_GuoyangBian_20261229"); // 创建一个文件夹来存储所有论文

    // 定义所有文件的路径
    const files = [
        './journal_club_papers/P49_GuoyangBian_20261229/Data-Driven_Disassembly_Line_Allocation_via_RoBERTa_Fine-Tuning_and_Reinforcement_Learning(1).pdf',
        './journal_club_papers/P49_GuoyangBian_20261229/Human-in-the-loop dynamic disassembly replanning under uncertainty with language-based preference alignment(1).pdf',
        './journal_club_papers/P49_GuoyangBian_20261229/Leveraging_Large_Language_Models_to_Empower_Bayesian_Networks_for_Reliable_Human-Robot_Collaborative_Disassembly_Sequence_Planning_in_Remanufacturing(1).pdf'
    ];

    try {
        // 下载每个文件并将其添加到zip文件中
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`Failed to fetch ${file}`);
            const blob = await response.blob();
            const fileName = file.split('/').pop(); // 从路径中提取文件名
            folder.file(fileName, blob); // 将每个文件添加到zip文件夹中
        }

        // 生成ZIP文件并触发下载
        zip.generateAsync({ type: 'blob' }).then(function(content) {
            saveAs(content, "Papers_GuoyangBian_20261229"); // 使用FileSaver.js保存文件
        });
    } catch (error) {
        console.error('Error downloading files:', error);
        alert('Failed to download files. Please check the file paths or try again later.');
    }
}
